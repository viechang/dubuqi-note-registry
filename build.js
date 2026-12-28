'use strict'

/**
 * 从 npm 拉取 extensions.json 登记的扩展元数据，缓存图标 / README / CHANGELOG 到 cdn/，
 * 并生成 index.json。
 *
 * 环境变量：
 * - CDN_BASE：静态资源基址，默认 https://viechang.github.io/dubuqi-note-registry/
 * - SYNC_NPMMIRROR=1：构建后触发 npmmirror 同步（默认关闭）
 *
 * 用法：node build.js
 */
const fs = require('node:fs')
const path = require('node:path')

const { official = [], registry = [] } = require('./extensions.json')

const CDN_BASE = (process.env.CDN_BASE || 'https://viechang.github.io/dubuqi-note-registry/').replace(/\/?$/, '/')
const JSDELIVR_NPM = 'https://fastly.jsdelivr.net/npm/'
const UNPKG_NPM = 'https://unpkg.com/'
const IMAGE_HOSTS = ['github.com', 'githubusercontent.com', 'user-images.githubusercontent.com']
const CDN_DIR = path.join(__dirname, 'cdn')

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function fetchOnce (url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(30000),
    headers: { 'user-agent': 'dubuqi-note-registry-builder' },
  })
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${url}`)
  }
  return res
}

/**
 * 依次尝试多个候选 URL；每个 URL 最多重试 attempts 次（线性退避）。
 * 刚发布 npm 时 jsDelivr / unpkg 可能尚未同步，重试能避免把 404 页面当成资源保存。
 */
async function fetchOk (urls, attempts = 6) {
  const list = Array.isArray(urls) ? urls : [urls]
  let lastError
  for (let round = 1; round <= attempts; round++) {
    for (const url of list) {
      try {
        return await fetchOnce(url)
      } catch (error) {
        lastError = error
        console.warn(`  retry ${round}/${attempts}: ${error.message}`)
      }
    }
    await sleep(1000 * round)
  }
  throw lastError
}

function npmAssetUrls (id, version, filename) {
  const clean = filename.replace(/^\.\//, '')
  return [
    `${JSDELIVR_NPM}${id}@${version}/${clean}`,
    `${UNPKG_NPM}${id}@${version}/${clean}`,
  ]
}

async function cacheAsset (id, version, filename) {
  if (!filename) return filename

  let source
  let relName
  if (/^https?:\/\//.test(filename)) {
    source = filename
    relName = path.posix.basename(new URL(source).pathname)
  } else {
    relName = filename.replace(/^\.\//, '')
    source = npmAssetUrls(id, version, filename)
  }

  const rel = path.posix.join('cdn', id, version, relName)
  const res = await fetchOk(source)
  const buf = Buffer.from(await res.arrayBuffer())

  let finalRel = rel
  if (!path.posix.extname(finalRel)) {
    const ext = (res.headers.get('content-type') || '').split('/')[1]?.split(';')[0]?.trim()
    if (!ext) throw new Error(`missing content-type: ${Array.isArray(source) ? source[0] : source}`)
    finalRel = `${finalRel}.${ext}`
  }

  const target = path.join(__dirname, finalRel)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, buf)
  return new URL(finalRel, CDN_BASE).toString()
}

async function cacheMarkdown (id, version, filename) {
  const res = await fetchOk(/^https?:\/\//.test(filename) ? filename : npmAssetUrls(id, version, filename))
  let markdown = await res.text()

  const matches = markdown.match(/!\[[^\]]*\]\(([^)]+)\)/g) || []
  for (const raw of matches) {
    const imgUrl = raw.match(/!\[[^\]]*\]\(([^)]+)\)/)[1]
    let hostname = ''
    try {
      hostname = new URL(imgUrl, 'https://example.invalid').hostname
    } catch {
      continue
    }
    if (!IMAGE_HOSTS.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`))) continue
    const cdnUrl = await cacheAsset(id, version, imgUrl)
    markdown = markdown.split(imgUrl).join(cdnUrl)
  }

  const rel = path.posix.join('cdn', id, version, path.posix.basename(filename.replace(/^\.\//, '')))
  const target = path.join(__dirname, rel)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, markdown)
  return new URL(rel, CDN_BASE).toString()
}

async function fetchInfo (id, version) {
  const meta = await fetchOk(`https://registry.npmjs.org/${id.replace('/', '%2F')}`).then((res) => res.json())
  const pkg = meta.versions?.[version]
  if (!pkg) {
    throw new Error(`${id}@${version} not found on npm (dist-tags: ${JSON.stringify(meta['dist-tags'] || {})})`)
  }

  for (const key of Object.keys(pkg)) {
    if (key.startsWith('_') || [
      'devDependencies', 'dependencies', 'peerDependencies', 'optionalDependencies', 'bundledDependencies', 'scripts'
    ].includes(key)) {
      delete pkg[key]
    }
  }
  if (pkg.dist) {
    delete pkg.dist.signatures
    delete pkg.dist['npm-signature']
  }

  pkg.icon = await cacheAsset(id, version, pkg.icon)
  pkg.readmeUrl = await cacheMarkdown(id, version, pkg.readmeUrl || 'README.md')
  pkg.changelogUrl = await cacheAsset(id, version, pkg.changelogUrl || 'CHANGELOG.md')
  return pkg
}

async function triggerSyncPackage (id) {
  const url = `https://registry-direct.npmmirror.com/${encodeURIComponent(id)}/sync?sync_upstream=true`
  const res = await fetch(url, { method: 'PUT', signal: AbortSignal.timeout(30000) })
  if (!res.ok) {
    throw new Error(`npmmirror sync failed: HTTP ${res.status} ${url}`)
  }
  console.log(`Synced npmmirror: ${id}`)
}

async function main () {
  fs.rmSync(CDN_DIR, { recursive: true, force: true })

  const data = []
  for (const [list, origin] of [[official, 'official'], [registry, 'registry']]) {
    for (const item of list) {
      console.log(`Transform ${origin} ${item.id}@${item.version}`)
      data.push({ ...(await fetchInfo(item.id, item.version)), origin })
    }
  }

  fs.writeFileSync(path.join(__dirname, 'index.json'), JSON.stringify(data, null, 2) + '\n')
  console.log(`Wrote index.json (${data.length} entries)`)

  if (process.env.SYNC_NPMMIRROR === '1') {
    try {
      await triggerSyncPackage('@viechang/dubuqi-note-registry')
    } catch (error) {
      console.warn(`npmmirror sync skipped: ${error.message}`)
    }
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

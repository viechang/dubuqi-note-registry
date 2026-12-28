/**
 * 校验 index.json 与 extensions.json 一致、CDN 资源已落盘、元数据来源正确。
 *
 * 用法：node scripts/verify-index.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const check = (condition, message) => {
  if (!condition) errors.push(message)
}

const CDN_BASE = (process.env.CDN_BASE || 'https://viechang.github.io/dubuqi-note-registry/').replace(/\/?$/, '/')
const extensions = JSON.parse(fs.readFileSync(path.join(root, 'extensions.json'), 'utf8'))
const indexFile = path.join(root, 'index.json')
if (!fs.existsSync(indexFile)) {
  console.error('verify-index failed: index.json missing (run npm run build first)')
  process.exit(1)
}
const indexText = fs.readFileSync(indexFile, 'utf8')
const index = JSON.parse(indexText)

const expected = [
  ...(extensions.official || []).map((item) => ({ ...item, origin: 'official' })),
  ...(extensions.registry || []).map((item) => ({ ...item, origin: 'registry' })),
]

check(Array.isArray(index), 'index.json must be an array')
check(index.length === expected.length, `index.json has ${index.length} entries, expected ${expected.length}`)
check(!indexText.includes('registry.yank-note.com'), 'index.json must not reference registry.yank-note.com')

const seen = new Set()
for (const item of index) {
  const key = `${item.name}@${item.version}`
  check(!seen.has(key), `duplicate entry: ${key}`)
  seen.add(key)

  const match = expected.find((entry) => entry.id === item.name && entry.version === item.version)
  check(Boolean(match), `unexpected entry: ${key}`)
  if (match) check(item.origin === match.origin, `${key}: origin ${item.origin} != ${match.origin}`)
  check(item.origin === 'official' || item.origin === 'registry', `${key}: invalid origin ${item.origin}`)

  check(typeof item.dist?.tarball === 'string' && item.dist.tarball.startsWith('https://registry.npmjs.org/'), `${key}: dist.tarball must point to registry.npmjs.org`)
  check(!('dependencies' in item) && !('devDependencies' in item) && !('scripts' in item), `${key}: stripped fields still present`)
  check(!item.dist?.signatures && !item.dist?.['npm-signature'], `${key}: dist signatures should be stripped`)

  for (const field of ['icon', 'readmeUrl', 'changelogUrl']) {
    const value = item[field]
    check(typeof value === 'string' && value.startsWith(CDN_BASE), `${key}: ${field} must start with CDN_BASE (${CDN_BASE})`)
    if (typeof value === 'string' && value.startsWith(CDN_BASE)) {
      const rel = decodeURIComponent(value.slice(CDN_BASE.length).split('?')[0])
      check(fs.existsSync(path.join(root, rel)), `${key}: local cdn asset missing: ${rel}`)
    }
  }
}

for (const entry of expected) {
  check(seen.has(`${entry.id}@${entry.version}`), `missing index entry: ${entry.id}@${entry.version}`)
}

if (errors.length) {
  console.error('verify-index failed:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}
console.log(`verify-index passed: ${index.length} entries, CDN_BASE=${CDN_BASE}`)

import assert from 'node:assert/strict'
import { isIP } from 'node:net'

export function publicURL(key) {
  const raw = process.env[key]
  assert(raw, 'Set ' + key + ' to the public HTTPS URL')
  const url = new URL(raw)
  const host = url.hostname.replace(/\.$/,'')
  assert(url.protocol === 'https:' && !url.search && !url.hash && !url.username && !url.password &&
    host.includes('.') && !isIP(host) && !/(^|\.)(localhost|local|internal)$/.test(host),
    'Expected a public HTTPS domain without credentials, query or fragment in ' + key)
  return url.href.replace(/\/$/, '')
}

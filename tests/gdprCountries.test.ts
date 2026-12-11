import { describe, expect, it, vi } from 'vitest'
import { detectCountryCode, isLocalHost } from '../app/utils/gdprCountries'

describe('detectCountryCode', () => {
  it.each(['localhost', 'app.localhost', '127.0.0.1', '[::1]'])('treats %s as a local host', (host) => {
    expect(isLocalHost(host)).toBe(true)
  })

  it('does not treat a real domain as local', () => {
    expect(isLocalHost('wordquiz.laraue.com')).toBe(false)
  })

  it('does not ask Cloudflare on a local host', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    expect(await detectCountryCode('localhost')).toBeNull()
    expect(fetchSpy).not.toHaveBeenCalled()
    fetchSpy.mockRestore()
  })

  it('reads the country from the trace on a real domain', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('fl=1\nloc=GE\n'))
    expect(await detectCountryCode('wordquiz.laraue.com')).toBe('GE')
    fetchSpy.mockRestore()
  })
})

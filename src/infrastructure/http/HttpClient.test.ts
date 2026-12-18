import { describe, expect, it, vi } from 'vitest'
import { buildRequestUrl, createFetchHttpClient, HttpError } from './HttpClient'

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

describe('HttpClient', () => {
  it('requests the url directly when there is no proxy', () => {
    expect(buildRequestUrl('https://a.com/x?y=1')).toBe('https://a.com/x?y=1')
  })

  it('wraps the encoded url with the CORS proxy prefix', () => {
    expect(buildRequestUrl('https://a.com/x?y=1', 'https://proxy/raw?url=')).toBe(
      'https://proxy/raw?url=https%3A%2F%2Fa.com%2Fx%3Fy%3D1',
    )
  })

  it('parses the JSON body', async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse({ ok: true }))
    const client = createFetchHttpClient({ fetchFn })

    await expect(client.getJson('https://a.com')).resolves.toEqual({ ok: true })
    expect(fetchFn).toHaveBeenCalledWith('https://a.com')
  })

  it('throws an HttpError on non-2xx responses', async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse({}, 503))
    const client = createFetchHttpClient({ fetchFn })

    await expect(client.getJson('https://a.com')).rejects.toBeInstanceOf(HttpError)
  })
})

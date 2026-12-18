export interface HttpClient {
  getJson<T>(url: string): Promise<T>
}

export class HttpError extends Error {
  readonly status: number

  constructor(url: string, status: number) {
    super(`Request to ${url} failed with status ${status}`)
    this.name = 'HttpError'
    this.status = status
  }
}

interface FetchHttpClientOptions {
  /** CORS proxy prefix (e.g. allorigins). Requests go directly to the URL when omitted. */
  readonly corsProxyUrl?: string | undefined
  readonly fetchFn?: typeof fetch
}

export const buildRequestUrl = (url: string, corsProxyUrl?: string): string =>
  corsProxyUrl ? `${corsProxyUrl}${encodeURIComponent(url)}` : url

export const createFetchHttpClient = ({
  corsProxyUrl,
  fetchFn = (...args) => fetch(...args),
}: FetchHttpClientOptions = {}): HttpClient => ({
  async getJson<T>(url: string): Promise<T> {
    const requestUrl = buildRequestUrl(url, corsProxyUrl)
    const response = await fetchFn(requestUrl)
    if (!response.ok) throw new HttpError(requestUrl, response.status)
    return (await response.json()) as T
  },
})

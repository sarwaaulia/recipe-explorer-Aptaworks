export class ApiError extends Error {
  status?: number
  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const BASE_URL = 'https://dummyjson.com'

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}`, { signal })
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err
    throw new ApiError('Failed connect to API. Try again later.')
  }

  if (!response.ok) {
    throw new ApiError(`Something went wrong.`, response.status)
  }

  try {
    return (await response.json()) as T
  } catch {
    throw new ApiError('Failed to read recipe services')
  }
}
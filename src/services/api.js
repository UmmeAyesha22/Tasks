// All HTTP requests live here so components never need to know the API URL.
// Change the address with VITE_API_URL in a .env file (see .env.example).
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal })
  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}`)
    error.status = response.status
    throw error
  }
  return response.json()
}

async function requestList(path, signal) {
  const data = await request(path, signal)
  if (!Array.isArray(data)) throw new Error('The server returned an unexpected response.')
  return data
}

export const getNotices = (signal) => requestList('/notices', signal)
export const getNotice = (id, signal) => request(`/notices/${encodeURIComponent(id)}`, signal)
export const getEvents = (signal) => requestList('/events', signal)

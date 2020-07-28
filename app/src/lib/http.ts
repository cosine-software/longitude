import { getItem } from './storage'

// if we're running in gatsby's self host for development, then CORS over to the ASP.NET server
// const baseUrl = process.env.HTTP_API || ''
const baseUrl = 'http://localhost:5000/'

const send = (method: string, url: string, body?: any) => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()

    xhr.open(method, baseUrl + url, true)
    xhr.setRequestHeader('Content-Type', 'application/json')
    xhr.setRequestHeader('Accept', 'application/json')
    const token = getItem('token')
    if (token) {
      xhr.withCredentials = true
      xhr.setRequestHeader('Authorization', `Bearer ${token}`)
    }
    xhr.onload = () => {
      try {
        if (xhr.status >= 400) return reject(xhr.status)
        resolve(JSON.parse(xhr.responseText || 'null'))
      } catch (e) {
        reject(e)
      }
    }

    xhr.onerror = reject

    xhr.send(body ? JSON.stringify(body) : undefined)
  })
}

export const get = (url: string) => send('GET', url)
export const put = (url: string, body: any) => send('PUT', url, body)
export const post = (url: string, body: any) => send('POST', url, body)
export const del = (url: string) => send('DELETE', url)

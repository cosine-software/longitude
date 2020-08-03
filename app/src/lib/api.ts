import { UserModel, ActionBody, NarrativeModel } from './models'
import { get, post } from './http'

function getT<T>(url: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    get(url)
      .then(data => resolve(data as T))
      .catch(reject)
  })
}

function postT<T>(url: string, body: any): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    post(url, body)
      .then(data => resolve(data as T))
      .catch(reject)
  })
}

export const getUser = (): Promise<UserModel> => getT<UserModel>(`api/user`)

export const updateUser = (update: ActionBody): Promise<UserModel> =>
  postT<UserModel>(`api/user`, update)

export const postToken = (idToken: string): Promise<{ token: string }> =>
  postT<{ token: string }>(`api/auth/${idToken}`, null)

export const addNarrative = (name: string) =>
  postT<UserModel>(`api/user`, {
    action: 'addNarrative',
    value: name
  } as ActionBody)

export const getNarrative = (id: string) =>
  getT<NarrativeModel>(`api/narrative/${id}`)

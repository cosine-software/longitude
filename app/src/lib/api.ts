import {
  UserModel,
  ActionBody,
  NarrativeModel,
  AddDataSource,
  AddScene
} from './models'
import { get, post, del, put } from './http'

function getT<T>(url: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    get(url)
      .then(data => resolve(data as T))
      .catch(reject)
  })
}

function delT<T>(url: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    del(url)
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

function putT<T>(url: string, body: any): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    put(url, body)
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

export const addNarrativeDataSource = (
  narrativeId: string,
  body: AddDataSource
) => postT<NarrativeModel>(`api/narrative/${narrativeId}/datasource`, body)

export const deleteNarrativeDataSource = (
  narrativeId: string,
  dataSourceId: string
) =>
  delT<NarrativeModel>(
    `api/narrative/${narrativeId}/datasource/${dataSourceId}`
  )

export const addNarrativeScene = (narrativeId: string, body: AddScene) =>
  postT<NarrativeModel>(`api/narrative/${narrativeId}/scene`, body)

export const updateNarrativeScene = (narrativeId: string, body: AddScene) =>
  putT<NarrativeModel>(`api/narrative/${narrativeId}/scene`, body)

export const deleteNarrativeScene = (narrativeId: string, sceneId: string) =>
  delT<NarrativeModel>(`api/narrative/${narrativeId}/scene/${sceneId}`)

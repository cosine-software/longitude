import React from 'react'
import ReactDOM from 'react-dom'
import { getItem, delItem } from './lib/storage'
import Layout from './components/layout'
import LogIn from './components/login'
import EmptyLayout from './components/empty-layout'
import routie from './lib/routie'
import Loading from './components/loading'

import HomeIndex from './home/index'
import NewNarrativePage from './narrative/new-narrative-page'
import NarrativePage from './narrative/narrative-page'
import { getUser, getNarrative } from './lib/api'
import { UserModel, NarrativeModel } from './lib/models'
import ModalLayout from './components/modal-layout'

const render = (jsx: any) =>
  ReactDOM.render(jsx, document.getElementById('root'))

const renderLoading = () =>
  render(
    <EmptyLayout>
      <Loading />
    </EmptyLayout>
  )

renderLoading()

routie('/', () => {
  const handleUpdate = (newUser: UserModel) => {
    user = newUser
    doRender()
  }

  const doRender = () => {
    if (!user) return renderLogInPage()
    render(
      <Layout menu="home">
        <HomeIndex user={user} onUpdate={handleUpdate} />
      </Layout>
    )
  }

  doRender()
})

routie('/new-narrative', () => {
  if (!user) return renderLogInPage()
  const handleSubmit = (newUser: UserModel) => (user = newUser)
  render(
    <ModalLayout>
      <NewNarrativePage user={user} onUpdateUser={handleSubmit} />
    </ModalLayout>
  )
})

routie('/narrative/:id', async (id: string) => {
  render(
    <EmptyLayout>
      <Loading />
    </EmptyLayout>
  )

  let narrative = await getNarrative(id)
  const handleUpdate = (newNarrative: NarrativeModel) => {
    narrative = newNarrative
    doRender()
  }

  const doRender = () => {
    if (!user) return renderLogInPage()
    render(
      <Layout menu="home">
        <NarrativePage
          narrative={narrative}
          user={user}
          onUpdate={handleUpdate}
        />
      </Layout>
    )
  }
  doRender()
})

const renderLogInPage = () => {
  render(
    <EmptyLayout>
      <LogIn onSuccess={loadUser} />
    </EmptyLayout>
  )
}

let user: UserModel | undefined

const loadUser = async () => {
  try {
    user = await getUser()
    routie.reload()
    routie('/')
  } catch (e) {
    delItem('token')
    user = undefined
    renderLogInPage()
  }
}

if (getItem('token')) {
  console.log('token found')
  loadUser()
} else {
  console.log('token not found')
  renderLogInPage()
}

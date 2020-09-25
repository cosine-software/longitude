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
import { UserModel, NarrativeModel, SceneModel, SceneType } from './lib/models'
import ModalLayout from './components/modal-layout'
import TitleScene from './scene/title-scene'
import MapScene from './scene/map-scene'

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

let narrative: NarrativeModel | undefined = undefined
routie('/narrative/:id', async (id: string) => {
  render(
    <EmptyLayout>
      <Loading />
    </EmptyLayout>
  )

  if (!(narrative && narrative.id === id)) {
    narrative = await getNarrative(id)
  }
  const handleUpdate = (newNarrative: NarrativeModel) => {
    narrative = newNarrative
    doRender()
  }

  const doRender = () => {
    if (!user) return renderLogInPage()
    if (!narrative) return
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

routie(
  '/narrative/:narrativeId/scene/:sceneId',
  async (narrativeId: string, sceneId: string) => {
    render(
      <EmptyLayout>
        <Loading />
      </EmptyLayout>
    )

    if (!(narrative && narrative.id === narrativeId)) {
      narrative = await getNarrative(narrativeId)
    }
    const handleUpdate = (newNarrative: NarrativeModel) => {
      narrative = newNarrative
      doRender()
    }

    const renderSceneType = (scene: SceneModel) => {
      if (!user) return null
      if (!narrative) return null
      const props = {
        scene,
        narrative,
        user,
        onUpdate: handleUpdate
      }
      switch (scene.type) {
        case SceneType.Map:
          return <MapScene {...props} />
        case SceneType.Title:
          return <TitleScene {...props} />
      }
    }

    const doRender = () => {
      const scene = narrative?.scenes.find(x => x.id === sceneId)
      if (!scene) return renderLogInPage()
      render(<Layout menu="home">{renderSceneType(scene)}</Layout>)
    }
    doRender()
  }
)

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

import React from 'react'
import { ISceneProps } from './ISceneProps'
import Heading from './heading'
import SceneTabs from './scene-tabs'
import { updateNarrativeScene } from '../lib/api'
import { SceneModel } from '../lib/models'
import MultiButton from '../components/multi-button'
import ModalLayout from '../components/modal-layout'

interface IState {
  title: string
  loading: boolean
  content: string
  addMode: string
}

class MapScene extends React.Component<ISceneProps> {
  state: IState = {
    title: this.props.scene.title,
    content: this.props.scene.content,
    loading: false,
    addMode: ''
  }

  handleChange = (
    field: keyof IState,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newState: any = {}
    newState[field] = event.target.value
    this.setState(newState)
  }

  handleAdd = (addMode: string) => this.setState({ addMode })

  handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      this.setState({ loading: true })
      const newScene: SceneModel = {
        id: this.props.scene.id,
        actions: this.props.scene.actions,
        content: this.state.content,
        created: this.props.scene.created,
        title: this.state.title,
        type: this.props.scene.type,
        metadata: []
      }
      const newNarrative = await updateNarrativeScene(
        this.props.narrative.id,
        newScene
      )
      this.props.onUpdate(newNarrative)
      window.location.href = `#/narrative/${this.props.narrative.id}`
    } catch {
      this.setState({ loading: false })
    }
  }

  renderForm = () => {
    return (
      <form className="ui form" onSubmit={this.handleSubmit}>
        <>
          <div className="field">
            <label>Title</label>
            <input
              type="text"
              value={this.state.title}
              onChange={this.handleChange.bind(null, 'title')}
              placeholder="New narrative"
            />
          </div>
          <div className="field">
            <label>Actions</label>
            <MultiButton
              buttonClass="ui secondary large button dropdown"
              onSelect={this.handleAdd}
              title="Add new action"
              values={[
                'Add data to the map',
                'Remove data from the map',
                'Set map position'
              ]}
            />
          </div>
        </>
        <>
          <button
            className={`ui secondary button ${this.state.loading && 'loading'}`}
            type="submit"
            disabled={!this.state.title}
          >
            Save
          </button>
          <a
            className="ui button"
            href={`#/narrative/${this.props.narrative.id}`}
          >
            Cancel
          </a>
        </>
      </form>
    )
  }

  renderModal() {
    if (!this.state.addMode) return <></>
    return (
      <ModalLayout>
        <div className="ui segment">MODAL</div>
      </ModalLayout>
    )
  }

  render() {
    return (
      <>
        <Heading {...this.props} />
        <SceneTabs>
          <>{this.renderForm()}</>
          <>Preview</>
        </SceneTabs>
        {this.renderModal()}
      </>
    )
  }
}

export default MapScene

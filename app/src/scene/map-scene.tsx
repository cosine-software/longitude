import React from 'react'
import { ISceneProps } from './ISceneProps'
import Heading from './heading'
import SceneTabs from './scene-tabs'
import { updateNarrativeScene } from '../lib/api'
import {
  ActionType,
  DataSourceModel,
  MapAction,
  SceneModel
} from '../lib/models'
import MultiButton from '../components/multi-button'
import ModalLayout from '../components/modal-layout'
import Section from '../components/section'

interface IState {
  title: string
  loading: boolean
  content: string
  addMode: string
}

class DataPicker extends React.Component<
  ISceneProps & { onSelect: (id: string) => void },
  { selected: string }
> {
  state = {
    selected: this.props.narrative.dataSources[0]?.id || ''
  }

  handleClick = (selected: string) => {
    this.setState({ selected })
  }

  renderDataSource = (dataSource: DataSourceModel) => {
    return (
      <div className="field" key={dataSource.id}>
        <div className="ui radio checkbox">
          <input
            type="radio"
            checked={this.state.selected === dataSource.id}
            onChange={this.handleClick.bind(null, dataSource.id)}
          />
          <label>{dataSource.name}</label>
        </div>
      </div>
    )
  }

  render() {
    return (
      <Section>
        <>
          <h4>Data sources available</h4>
          <div className="grouped fields">
            {this.props.narrative.dataSources.map(this.renderDataSource)}
          </div>
        </>
        <>
          <button
            className="ui large secondary button"
            type="submit"
            onClick={this.props.onSelect.bind(null, this.state.selected)}
          >
            Add
          </button>
          <button
            className="ui large button"
            onClick={this.props.onSelect.bind(null, '')}
          >
            Cancel
          </button>
        </>
      </Section>
    )
  }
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

  handleAddDataSource = (dataSource: string) => {
    if (dataSource) {
      this.props.scene.actions.push({
        dataSource,
        type: ActionType.Add
      })
      this.props.onUpdate(this.props.narrative)
    }
    this.setState({ addMode: '' })
  }

  handleRemoveAction = (action: MapAction) => {
    this.props.scene.actions = this.props.scene.actions.filter(
      x => x !== action
    )
    this.props.onUpdate(this.props.narrative)
  }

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
            <table className="ui table">
              <tbody>
                {this.props.scene.actions.map((action, index) => (
                  <tr key={index}>
                    <td>{ActionType[action.type]}</td>
                    <td>
                      {
                        this.props.narrative.dataSources.find(
                          x => x.id === action.dataSource
                        )?.name
                      }
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        className="ui button small red"
                        onClick={this.handleRemoveAction.bind(null, action)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
        <>
          <button
            className={`ui secondary large button ${
              this.state.loading && 'loading'
            }`}
            type="submit"
            disabled={!this.state.title}
          >
            Save
          </button>
          <a
            className="ui large button"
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

    switch (this.state.addMode) {
      case 'Add data to the map':
        return (
          <ModalLayout>
            <DataPicker {...this.props} onSelect={this.handleAddDataSource} />
          </ModalLayout>
        )
      case 'Remove data from the map':
      case 'Set map position':
      default:
        return <></>
    }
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

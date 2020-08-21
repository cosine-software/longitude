import React from 'react'
import { INarrativeProps } from './INarrativeProps'
import MultiButton from '../components/multi-button'
import { SceneType, SceneModel } from '../lib/models'
import { addNarrativeScene, deleteNarrativeScene } from '../lib/api'
import styled from 'styled-components'

const ClickableRow = styled.tr`
  cursor: pointer;
  :hover {
    background: whitesmoke;
  }
`

interface IState {}

const toSceneType = (value: string) => {
  switch (value) {
    case 'Title scene':
      return SceneType.Title
    case 'Map scene':
      return SceneType.Map
    default:
      console.log('unknown type')
      return SceneType.Map
  }
}

class ScenesTab extends React.Component<INarrativeProps, IState> {
  handleAdd = async (value: string) => {
    let type = toSceneType(value)
    const newNarrative = await addNarrativeScene(this.props.narrative.id, {
      type
    })
    this.props.onUpdate(newNarrative)
  }

  handleDelete = async (
    id: string,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
    event.stopPropagation()
    const newNarrative = await deleteNarrativeScene(this.props.narrative.id, id)
    this.props.onUpdate(newNarrative)
  }

  renderNone() {
    if (this.props.narrative.scenes.length > 0) return <></>
    return (
      <div className="ui blue message">
        Add scenes provide content and trigger changes to the map.
      </div>
    )
  }

  renderAddButton() {
    return (
      <MultiButton
        buttonClass="ui secondary large button dropdown"
        onSelect={this.handleAdd}
        title="Add new scene"
        values={['Title scene', 'Map scene']}
      />
    )
  }

  handleSceneClick = (scene: SceneModel) => {
    window.location.href = `#/narrative/${this.props.narrative.id}/scene/${scene.id}`
  }

  renderScenes() {
    if (this.props.narrative.scenes.length === 0) return <></>
    return (
      <table className="ui padded table">
        <thead>
          <tr>
            <th>#</th>
            <th>Scene type</th>
            <th>Name</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {this.props.narrative.scenes.map((x, index) => {
            return (
              <ClickableRow
                key={x.id}
                onClick={this.handleSceneClick.bind(null, x)}
              >
                <td>{index + 1}</td>
                <td>{SceneType[x.type]}</td>
                <td>{x.title}</td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    onClick={this.handleDelete.bind(null, x.id)}
                    className="ui button small red"
                  >
                    Delete
                  </button>
                </td>
              </ClickableRow>
            )
          })}
        </tbody>
      </table>
    )
  }

  render() {
    return (
      <>
        {this.renderNone()}
        {this.renderAddButton()}
        {this.renderScenes()}
      </>
    )
  }
}

export default ScenesTab

import React from 'react'
import { ISceneProps } from './ISceneProps'
import Heading from './heading'
import SceneTabs from './scene-tabs'
import { updateNarrativeScene } from '../lib/api'
import { SceneModel } from '../lib/models'
import RadioGroup from '../components/radio-group'
import { PhotosWithTotalResults, Photo, createClient } from 'pexels'
import styled from 'styled-components'

const pexelsKey = '563492ad6f91700001000001091719e46700454693efd21c8c8edbad'

const ImageContainer = styled.div`
  margin: 12px;
  cursor: pointer;
  display: inline-block;
  &:hover {
    opacity: 0.8;
  }
`
const Image = styled.img`
  border-radius: 4px;
`

interface IBackgroundPickerState {
  activeValue: string
}

interface IStockImagePickerState {
  query: string
  photos: Photo[]
  loading: boolean
}

class StockImagePicker extends React.Component<{}, IStockImagePickerState> {
  state: IStockImagePickerState = {
    query: '',
    photos: [],
    loading: false
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    this.setState({ query: e.target.value })

  handleSearch = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()

    const { query } = this.state
    if (!query.trim()) return
    this.setState({ photos: [], loading: true })

    const client = createClient(pexelsKey)
    const results = (await client.photos.search({
      query
    })) as PhotosWithTotalResults
    this.setState({ photos: results.photos, loading: false })
  }

  render() {
    return (
      <>
        <div className="ui action input">
          <input
            type="text"
            placeholder="Search..."
            value={this.state.query}
            onChange={this.handleChange}
          />
          <button
            className={`ui button ${this.state.loading && 'loading'}`}
            onClick={this.handleSearch}
          >
            Search
          </button>
        </div>
        <div>
          {this.state.photos.map(x => (
            <ImageContainer key={x.id}>
              <Image src={x.src.tiny} />
            </ImageContainer>
          ))}
        </div>
        Photos provided by Pexels
      </>
    )
  }
}

class BackgroundPicker extends React.Component<
  ISceneProps,
  IBackgroundPickerState
> {
  state: IBackgroundPickerState = {
    activeValue: 'Map'
  }

  handleTabChange = (activeValue: string) => this.setState({ activeValue })

  renderCustomImage = () => {
    return <>Custom Image</>
  }

  renderStockImage = () => {
    return (
      <>
        <StockImagePicker />
      </>
    )
  }

  renderMap = () => {
    return <>Map</>
  }

  renderContentPanel = () => {
    switch (this.state.activeValue) {
      case 'Custom Image':
        return this.renderCustomImage()
      case 'Stock Image':
        return this.renderStockImage()
      case 'Map':
        return this.renderMap()
    }
    return <>Unknown setting</>
  }

  render() {
    return (
      <>
        <div className="field">
          <label>Select a background</label>
          <RadioGroup
            values={['Custom Image', 'Stock Image', 'Map']}
            value={this.state.activeValue}
            onChange={this.handleTabChange}
          />
          <div>{this.renderContentPanel()}</div>
        </div>
      </>
    )
  }
}

interface IState {
  title: string
  loading: boolean
  content: string
}

class TitleScene extends React.Component<ISceneProps> {
  state: IState = {
    title: this.props.scene.title,
    content: this.props.scene.content,
    loading: false
  }

  handleChange = (
    field: keyof IState,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newState: any = {}
    newState[field] = event.target.value
    this.setState(newState)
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
        type: this.props.scene.type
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
            <label>Sub title</label>
            <input
              type="text"
              value={this.state.content}
              onChange={this.handleChange.bind(null, 'content')}
              placeholder="Sub title"
            />
          </div>
          <div className="segment">
            <BackgroundPicker {...this.props} />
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

  render() {
    return (
      <>
        <Heading {...this.props} />
        <SceneTabs>
          <>{this.renderForm()}</>
          <>Preview</>
        </SceneTabs>
      </>
    )
  }
}

export default TitleScene

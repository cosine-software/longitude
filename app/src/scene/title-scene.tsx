import React from 'react'
import { ISceneProps } from './ISceneProps'
import Heading from './heading'
import SceneTabs from './scene-tabs'
import { updateNarrativeScene } from '../lib/api'
import { SceneModel, KeyValue } from '../lib/models'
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

const getValue = (meta: KeyValue[], key: string, defaultValue: string = '') => {
  const kv = (meta || []).find(x => x.key === key)
  if (kv) return kv.value
  return defaultValue
}

interface IBackgroundPickerState {
  activeValue: string
}

interface IStockImagePickerState {
  query: string
  photos: Photo[]
  loading: boolean
  url: string
  thumb: string
  credit: string
}

class StockImagePicker extends React.Component<
  { onMetaUpdate: (meta: KeyValue[]) => void; meta: KeyValue[] },
  IStockImagePickerState
> {
  state: IStockImagePickerState = {
    query: '',
    photos: [],
    loading: false,
    url: getValue(this.props.meta, 'stock.url'),
    thumb: getValue(this.props.meta, 'stock.thumb'),
    credit: getValue(this.props.meta, 'stock.credit')
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ query: e.target.value })
  }

  handleSelectImage = (selectedPhoto: Photo) => {
    this.setState({
      url: selectedPhoto.src.large2x,
      thumb: selectedPhoto.src.medium,
      credit: selectedPhoto.photographer
    })
    this.props.onMetaUpdate([
      {
        key: 'background',
        value: 'Stock Image'
      },
      {
        key: 'stock.url',
        value: selectedPhoto.src.large2x
      },
      {
        key: 'stock.thumb',
        value: selectedPhoto.src.medium
      },
      {
        key: 'stock.credit',
        value: selectedPhoto.photographer
      }
    ])
  }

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

  renderImage() {
    return (
      <>
        <h4>Selected image</h4>
        <Image src={this.state.thumb} />
        <p>Photo by {this.state.credit}</p>
        <div>
          <button
            className="ui button"
            onClick={() => this.setState({ url: '', thumb: '', credit: '' })}
          >
            Delete
          </button>
        </div>
        <p style={{ marginTop: 25 }}>Photos provided by Pexels</p>
      </>
    )
  }

  renderPicker() {
    return (
      <>
        <h4>Search for an image</h4>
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
            <ImageContainer
              key={x.id}
              onClick={this.handleSelectImage.bind(null, x)}
            >
              <Image src={x.src.tiny} />
            </ImageContainer>
          ))}
        </div>

        <p style={{ marginTop: 25 }}>Photos provided by Pexels</p>
      </>
    )
  }

  render() {
    return this.state.url ? this.renderImage() : this.renderPicker()
  }
}

class BackgroundPicker extends React.Component<
  ISceneProps & { onMetaUpdate: (meta: KeyValue[]) => void; meta: KeyValue[] },
  IBackgroundPickerState
> {
  state: IBackgroundPickerState = {
    activeValue: getValue(this.props.meta, 'background', 'Custom Image')
  }

  handleTabChange = (activeValue: string) => this.setState({ activeValue })

  renderCustomImage = () => {
    return <>Custom Image</>
  }

  renderMap = () => {
    return <>Map</>
  }

  renderContentPanel = () => {
    switch (this.state.activeValue) {
      case 'Custom Image':
        return this.renderCustomImage()
      case 'Stock Image':
        return (
          <StockImagePicker
            meta={this.props.meta || []}
            onMetaUpdate={this.props.onMetaUpdate}
          />
        )
      case 'Map':
        return this.renderMap()
    }
    return <>Unknown setting</>
  }

  render() {
    return (
      <div className="field">
        <label>Select a background</label>
        <RadioGroup
          values={['Custom Image', 'Stock Image', 'Map']}
          value={this.state.activeValue}
          onChange={this.handleTabChange}
        />
        <div className="ui secondary segment">{this.renderContentPanel()}</div>
      </div>
    )
  }
}

interface IState {
  title: string
  loading: boolean
  content: string
  metadata: KeyValue[]
}

class TitleScene extends React.Component<ISceneProps, IState> {
  state: IState = {
    title: this.props.scene.title,
    content: this.props.scene.content,
    loading: false,
    metadata: this.props.scene.metadata
  }

  handleChange = (
    field: keyof IState,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newState: any = {}
    newState[field] = event.target.value
    this.setState(newState)
  }

  generateMetadata = () => {
    const output: KeyValue[] = []

    return output
  }

  handleMetaUpdate = (metadata: KeyValue[]) => {
    this.setState({ metadata })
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
        metadata: this.state.metadata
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

          <BackgroundPicker
            {...this.props}
            onMetaUpdate={this.handleMetaUpdate}
            meta={this.state.metadata}
          />
        </>
        <>
          <button
            className={`ui large secondary button ${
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

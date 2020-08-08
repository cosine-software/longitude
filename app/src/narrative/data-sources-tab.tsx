import React, { createRef } from 'react'
import { INarrativeProps } from './INarrativeProps'
import styled from 'styled-components'
import { hint, Message } from '@mapbox/geojsonhint'
import walkGeoJson from '../lib/walkGeoJson'
import { GeoJSON } from 'geojson'
import { deleteNarrativeDataSource, addNarrativeDataSource } from '../lib/api'
import { DataSourceType, FeatureCount, FeatureType } from '../lib/models'

const HiddenDiv = styled.div`
  display: none;
`

const HintDiv = styled.div`
  display: inline-block;
  color: #696969;
  margin-left: 24px;
`

interface IState {
  loading: boolean
  errors: Message[]
}

class DataSourcesTab extends React.Component<INarrativeProps, IState> {
  state: IState = {
    loading: false,
    errors: []
  }

  fileInput = createRef<HTMLInputElement>()

  handleUploadClick = () => this.fileInput.current?.click()

  handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) return
    if (event.target.files.length === 0) return

    this.setState({ loading: true, errors: [] })
    const file = event.target.files[0]

    this.name = file.name

    const reader = new FileReader()
    reader.readAsText(file, 'UTF-8')
    reader.onload = (e: ProgressEvent<FileReader>) => {
      this.setState({ loading: false })
      this.handleFile((e.target?.result || '').toString())
    }
    reader.onerror = () => this.setState({ loading: false })
  }

  name = ''

  handleFile = async (data: string) => {
    const errors = hint(data)
    if (errors.length > 0) {
      this.setState({ errors, loading: false })
      return
    }
    const geoJson = JSON.parse(data) as GeoJSON
    const featureCounts = walkGeoJson(geoJson)
    if (featureCounts.length === 0) {
      this.setState({
        loading: false,
        errors: [
          {
            message: 'file contains no GeoJSON features',
            line: 0,
            level: 'error'
          }
        ]
      })
      return
    }
    const newNarrative = await addNarrativeDataSource(this.props.narrative.id, {
      data,
      featureCounts,
      name: this.name || 'new-file.json',
      type: DataSourceType.GeoJSON
    })
    this.props.onUpdate(newNarrative)
  }

  renderNone() {
    if (this.props.narrative.dataSources.length > 0) return <></>
    return (
      <div className="ui blue message">
        Upload GeoJSON data files to the narrative to display on the map.
      </div>
    )
  }

  renderErrors = () => {
    if (this.state.errors.length === 0) return <></>
    return (
      <div className="ui red message">
        The GeoJSON file contains errors
        <ul>
          {this.state.errors
            .filter((_, i) => i < 10)
            .map((x, i) => {
              return (
                <li key={i}>
                  {x.message} <small>(line {x.line})</small>
                </li>
              )
            })}
        </ul>
      </div>
    )
  }

  renderUploadButton() {
    return (
      <>
        <HiddenDiv>
          <input
            type="file"
            ref={this.fileInput}
            onChange={this.handleFileUpload}
          />
        </HiddenDiv>
        <button
          className={`ui large secondary button ${
            this.state.loading && 'loading'
          }`}
          onClick={this.handleUploadClick}
        >
          Upload
        </button>
        <HintDiv>
          Files should be in{' '}
          <a
            href="https://geojson.org/"
            rel="noopener noreferrer"
            target="_blank"
          >
            GeoJSON
          </a>{' '}
          format. If your data is in a different format,{' '}
          <a
            href="https://mapshaper.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mapshaper
          </a>{' '}
          can convert a variety of data formats to GeoJSON.
        </HintDiv>
      </>
    )
  }

  handleDelete = async (id: string) => {
    const newNarrative = await deleteNarrativeDataSource(
      this.props.narrative.id,
      id
    )
    this.props.onUpdate(newNarrative)
  }

  renderSummary = (featureCounts: FeatureCount[]) => {
    return featureCounts.map(
      x => `${x.count} ${FeatureType[x.type]}${x.count === 1 ? '' : 's'} `
    )
  }

  renderDataSources = () => {
    if (this.props.narrative.dataSources.length === 0) return <></>
    return (
      <table className="ui padded table">
        <thead>
          <tr>
            <th>Filename</th>
            <th>Features</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {this.props.narrative.dataSources.map(x => {
            return (
              <tr key={x.id}>
                <td>
                  <a href={x.url} download={x.name}>
                    {x.name}
                  </a>
                </td>
                <td>{this.renderSummary(x.featureCounts)}</td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    onClick={this.handleDelete.bind(null, x.id)}
                    className="ui button small red"
                  >
                    Delete
                  </button>
                </td>
              </tr>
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
        {this.renderUploadButton()}
        {this.renderErrors()}
        {this.renderDataSources()}
      </>
    )
  }
}

export default DataSourcesTab

import React, { createRef } from 'react'
import { INarrativeProps } from './INarrativeProps'
import styled from 'styled-components'

const HiddenDiv = styled.div`
  display: none;
`

interface IState {
  loading: boolean
}

class DataSourcesTab extends React.Component<INarrativeProps, IState> {
  state: IState = {
    loading: false
  }

  fileInput = createRef<HTMLInputElement>()

  handleUploadClick = () => this.fileInput.current?.click()

  handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) return
    this.setState({ loading: true })
    const file = event.target.files[0]
    console.log(file)
    const reader = new FileReader()
    reader.readAsText(file, 'UTF-8')
    reader.onload = (e: ProgressEvent<FileReader>) => {
      this.setState({ loading: false })
      this.handleFile((e.target?.result || '').toString())
    }
    reader.onerror = () => this.setState({ loading: false })
  }

  handleFile = (json: string) => {
    const geoJson = JSON.parse(json)
    console.log(geoJson)
  }

  renderNone() {
    if (this.props.narrative.dataSources.length > 0) return <></>
    return (
      <>
        <div className="ui blue message">
          Upload data sources to display on the map!
        </div>
        {this.renderUploadButton()}
      </>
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
        Files should be in{' '}
        <a
          href="https://geojson.org/"
          rel="noopener noreferrer"
          target="_blank"
        >
          GeoJSON format
        </a>
        .
      </>
    )
  }

  render() {
    return (
      <>
        {this.renderNone()}
        <table className="ui padded table">
          <tbody>
            <tr>
              <td>data sources</td>
            </tr>
          </tbody>
        </table>
      </>
    )
  }
}

export default DataSourcesTab

import React, { createRef } from 'react'
import 'ol/ol.css'
import { Map, View } from 'ol'
import styled from 'styled-components'
import { MapCommand } from './map-commands'

const MapDiv = styled.div`
  height: 100%;
  width: 100%;
`

interface IProps {
  mapCommands?: MapCommand[]
}

class MapComponent extends React.Component<IProps> {
  mapDiv = createRef<HTMLDivElement>()

  componentDidMount() {
    const map = new Map({
      view: new View({
        center: [0, 0],
        zoom: 1
      })
    })

    const { mapCommands } = this.props
    if (mapCommands) {
      const ctx = { map }
      mapCommands.forEach(command => command.apply(ctx))
    }
  }

  render() {
    return <MapDiv ref={this.mapDiv} />
  }
}

export default MapComponent

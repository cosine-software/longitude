import React, { createRef } from 'react'
import 'ol/ol.css'
import { Map as OlMap, View } from 'ol'
import styled from 'styled-components'

const MapDiv = styled.div`
  height: 100%;
  width: 100%;
`

interface IProps {
  registerMapCommand?: (register: (command: MapCommand) => void) => void
}

class Map extends React.Component {
  mapDiv = createRef<HTMLDivElement>()

  map: OlMap

  componentDidMount() {
    this.map = new OlMap({
      view: new View({
        center: [0, 0],
        zoom: 1
      })
    })
  }

  render() {
    return <MapDiv ref={this.mapDiv} />
  }
}

export default Map

import React, { createRef } from 'react'
import styled from 'styled-components'
import toolbox from './toolbox'

declare global {
  interface Window {
    Blockly: any
  }
}

const StyledDiv = styled.div`
  height: 600px;
`

class BlocklyComponent extends React.Component {
  divRef = createRef<HTMLDivElement>()
  workspace?: any

  componentDidMount() {
    this.workspace = (window.Blockly as any).inject(this.divRef.current, {
      toolbox,
      media: 'media/'
    })
  }

  render() {
    return <StyledDiv ref={this.divRef} />
  }
}

export default BlocklyComponent

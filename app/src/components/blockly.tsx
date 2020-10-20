import React, { createRef } from 'react'
import styled from 'styled-components'
import toolbox from './toolbox'
import addBlocks from './add-blocks'
import { ISceneProps } from '../scene/ISceneProps'

declare global {
  interface Window {
    Blockly: any
  }
}

const StyledDiv = styled.div`
  height: 600px;
`

class BlocklyComponent extends React.Component<ISceneProps> {
  divRef = createRef<HTMLDivElement>()
  workspace?: any

  componentDidMount() {
    addBlocks(this.props.narrative, this.props.scene)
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

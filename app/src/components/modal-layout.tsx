import React from 'react'
import styled from 'styled-components'

const StyledDiv = styled.div`
  backdrop-filter: blur(8px);
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
`

const ContentDiv = styled.div`
  position: fixed;
  width: 90vw;
  top: 50%;
  left: 50%;
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
`

const ModalLayout: React.FunctionComponent = props => (
  <StyledDiv>
    <ContentDiv>{props.children}</ContentDiv>
  </StyledDiv>
)

export default ModalLayout

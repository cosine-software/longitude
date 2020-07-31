import React from 'react'
import styled from 'styled-components'

const StyledDiv = styled.div`
  margin-top: 20vh;
  margin-left: 25vw;
  width: 50vw;
`

const ModalLayout: React.FunctionComponent = props => (
  <StyledDiv>{props.children}</StyledDiv>
)

export default ModalLayout

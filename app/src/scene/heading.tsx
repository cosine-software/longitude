import React from 'react'
import { ISceneProps } from './ISceneProps'
import styled from 'styled-components'

const PaddedIcon = styled.i`
  margin-left: 12px !important;
  margin-right: 12px !important;
`

export default (props: ISceneProps) => (
  <h1>
    {props.user.narratives.find(
      x => x.id === props.narrative.id
    )?.name ?? props.narrative.id}
    <PaddedIcon className="ui icon right chevron" />
    {props.scene.title}
  </h1>
)

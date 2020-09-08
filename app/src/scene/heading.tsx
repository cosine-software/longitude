import React from 'react'
import { ISceneProps } from './ISceneProps'
import styled from 'styled-components'

const PaddedIcon = styled.i`
  margin-left: 12px !important;
  margin-right: 12px !important;
`

const Link = styled.a`
  color: #696969;
  border-bottom: 1px dotted silver;
  &:hover {
    color: black;
  }
`

export default (props: ISceneProps) => (
  <h1>
    <Link href={`#/narrative/${props.narrative.id}`}>
      {props.user.narratives.find(x => x.id === props.narrative.id)?.name ??
        props.narrative.id}
    </Link>
    <PaddedIcon className="ui icon right chevron" />
    {props.scene.title}
  </h1>
)

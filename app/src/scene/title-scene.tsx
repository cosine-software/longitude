import React from 'react'
import { ISceneProps } from './ISceneProps';
import Heading from './heading'
import SceneTabs from './SceneTabs';

class TitleScene extends React.Component<ISceneProps> {
  render() {
    return (
      <>
        <Heading {...this.props} />
        <SceneTabs>
          <>Main</>
          <>Preview</>
        </SceneTabs>
      </>
    )
  }
}

export default TitleScene
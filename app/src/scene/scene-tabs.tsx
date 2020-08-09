import React from 'react'
import Tabs from '../components/tabs'

interface IState {
  activeIndex: number
}

const SceneTabs = class extends React.Component<{}, IState> {
  state: IState = {
    activeIndex: 0
  }

  handleOnChange = (activeIndex: number) => this.setState({ activeIndex })

  renderContent = () => {
    if (!this.props?.children) return <></>
    return (this.props?.children as any)[this.state.activeIndex] || <></>
  }

  render() {
    return (
      <>
        <Tabs
          tabClass="ui top attached tabular menu"
          activeIndex={this.state.activeIndex}
          onChange={this.handleOnChange}
          tabs={['Edit', 'Preview']}
        />
        <div className="ui bottom attached segment">{this.renderContent()}</div>
      </>
    )
  }
}

export default SceneTabs

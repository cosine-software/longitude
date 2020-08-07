import React from 'react'
import { UserModel, NarrativeModel } from '../lib/models'
import Tabs from '../components/tabs'
import { INarrativeProps } from './INarrativeProps'
import DataSourcesTab from './data-sources-tab'
import ScenesTab from './scenes-tab'
import SettingsTab from './settings-tab'

interface IProps {
  user: UserModel
  narrative: NarrativeModel
}

interface IState {
  loading: boolean
  activeIndex: number
}

const NarrativePage = class extends React.Component<INarrativeProps> {
  state: IState = {
    loading: false,
    activeIndex: 0
  }

  handleOnChange = (activeIndex: number) => this.setState({ activeIndex })

  renderContent = () => {
    switch (this.state.activeIndex) {
      case 0:
        return <ScenesTab {...this.props} />
      case 1:
        return <DataSourcesTab {...this.props} />
      case 2:
        return <SettingsTab {...this.props} />
      default:
        return <>unknown tab</>
    }
  }

  render() {
    return (
      <>
        <h1>
          {this.props.user.narratives.find(
            x => x.id === this.props.narrative.id
          )?.name ?? this.props.narrative.id}
        </h1>

        <Tabs
          tabClass="ui top attached tabular menu"
          activeIndex={this.state.activeIndex}
          onChange={this.handleOnChange}
          tabs={[
            'Steps',
            'Data sources',
            'Settings'
          ]}
        />
        <div className="ui bottom attached segment">
          {this.renderContent()}
        </div>

      </>
    )
  }
}

export default NarrativePage

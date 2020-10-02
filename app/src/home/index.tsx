import React from 'react'
import { UserModel, NarrativeSummary } from '../lib/models'
import styled from 'styled-components'
import routie from '../lib/routie'
import NewNarrativePage from './new-narrative-page'
import ModalLayout from '../components/modal-layout'

const PaddedDiv = styled.div`
  padding: 12px !important;
  cursor: pointer;
  :hover {
    background: whitesmoke;
  }
`

const TitleDiv = styled.div`
  font-size: 18px;
  margin-bottom: 12px;
`

const sorter = (a: NarrativeSummary, b: NarrativeSummary) => {
  return new Date(b.created).getTime() - new Date(a.created).getTime()
}

interface IProps {
  user: UserModel
  onUpdate: (user: UserModel) => void
}

interface IState {
  showNewNarrativePopup: boolean
}

const HomeIndex = class extends React.Component<IProps, IState> {
  state: IState = {
    showNewNarrativePopup: false
  }

  handleClick = (id: string) => this.setState({ showNewNarrativePopup: true })

  renderNewNarrative = () => {
    if (!this.state.showNewNarrativePopup) return <></>
    return (
      <>
        <ModalLayout>
          <NewNarrativePage
            onCancel={() => this.setState({ showNewNarrativePopup: false })}
            {...this.props}
          />
        </ModalLayout>
      </>
    )
  }

  renderNarrativeSummary = (summary: NarrativeSummary) => {
    return (
      <PaddedDiv
        className="ui segment"
        key={summary.id}
        onClick={this.handleClick.bind(null, summary.id)}
      >
        <TitleDiv>
          <a href={`#/narrative/${summary.id}`}>{summary.name}</a>
        </TitleDiv>
        <div className="right floated content">
          Created on {new Date(summary.created).toLocaleDateString()}
        </div>
      </PaddedDiv>
    )
  }
  render() {
    return (
      <>
        <h1>Welcome {this.props.user.name}</h1>
        <a
          className="ui secondary large button"
          onClick={() => this.setState({ showNewNarrativePopup: true })}
        >
          Add a new narrative
        </a>

        <h4>Narratives</h4>
        <div className="ui segments">
          {this.props.user.narratives
            .sort(sorter)
            .map(this.renderNarrativeSummary)}
        </div>

        {this.renderNewNarrative()}
      </>
    )
  }
}

export default HomeIndex

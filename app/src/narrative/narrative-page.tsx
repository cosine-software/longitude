import React from 'react'
import { UserModel, NarrativeModel } from '../lib/models'
import Section from '../components/section'

interface IProps {
  user: UserModel
  narrative: NarrativeModel
}

interface IState {
  loading: boolean
}

const NarrativePage = class extends React.Component<IProps> {
  state: IState = {
    loading: false
  }

  handleChange = (
    field: keyof IState,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newState: any = {}
    newState[field] = event.target.value
    this.setState(newState)
  }

  handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      this.setState({ loading: true })
    } catch {
      this.setState({ loading: false })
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

        <form className="ui form" onSubmit={this.handleSubmit}>
          <Section>
            <></>
            <>
              <button
                className={`ui secondary button ${
                  this.state.loading && 'loading'
                }`}
                type="submit"
              >
                Save
              </button>
              <a className="ui button" href="#/">
                Cancel
              </a>
            </>
          </Section>
        </form>
      </>
    )
  }
}

export default NarrativePage

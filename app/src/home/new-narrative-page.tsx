import React from 'react'
import { UserModel } from '../lib/models'
import Section from '../components/section'
import { addNarrative } from '../lib/api'
import routie from '../lib/routie'

interface IProps {
  user: UserModel
  onUpdate: (user: UserModel) => void
  onCancel: () => void
}

interface IState {
  name: string
  loading: boolean
}

const NewNarrativePage = class extends React.Component<IProps> {
  state: IState = {
    name: '',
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
      const newUser = await addNarrative(this.state.name)
      this.props.onUpdate(newUser)
      routie(
        `/narrative/${newUser.narratives[newUser.narratives.length - 1].id}`
      )
    } catch {
      this.setState({ loading: false })
    }
  }

  render() {
    return (
      <>
        <form className="ui form" onSubmit={this.handleSubmit}>
          <Section>
            <>
              <h4>
                Please provide a name for your new narrative to get started.
              </h4>

              <div className="field">
                <label>Name</label>
                <input
                  type="text"
                  value={this.state.name}
                  onChange={this.handleChange.bind(null, 'name')}
                  placeholder="New narrative"
                />
              </div>
            </>
            <>
              <button
                className={`ui large secondary button ${
                  this.state.loading && 'loading'
                }`}
                type="submit"
                disabled={!this.state.name}
              >
                Create
              </button>
              <a
                className="ui large button"
                href="#/"
                onClick={this.props.onCancel}
              >
                Cancel
              </a>
            </>
          </Section>
        </form>
      </>
    )
  }
}

export default NewNarrativePage

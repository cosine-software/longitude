import React from 'react'
import { UserModel } from '../lib/models'
import Section from '../components/section'
import routie from '../lib/routie'

interface IProps {
  user: UserModel
  onSubmit: (name: string) => void
}

interface IState {
  name: string
}

const HomeIndex = class extends React.Component<IProps> {
  state: IState = {
    name: ''
  }

  handleChange = (
    field: keyof IState,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newState: any = {}
    newState[field] = event.target.value
    this.setState(newState)
  }

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    this.props.onSubmit(this.state.name)
  }

  handleCancel = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    event.preventDefault()
    routie('/')
  }

  render() {
    return (
      <>
        <form className="ui form" onSubmit={this.handleSubmit}>
          <Section>
            <>
              <div className="field">
                Please provide a name for your new narrative to get started.
            </div>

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
                className="ui secondary button"
                type="submit"
                disabled={!this.state.name}
              >
                Create
              </button>
              <button className="ui button" onClick={this.handleCancel}>
                Cancel
              </button>
            </>
          </Section>
        </form>
      </>
    )
  }
}

export default HomeIndex

import React from 'react'
import { UserModel } from '../lib/models'

interface IProps {
  user: UserModel
  onUpdate: (user: UserModel) => void
}

const HomeIndex = class extends React.Component<IProps> {
  render() {
    return (
      <>
        <h1>Welcome {this.props.user.name}</h1>
        <a className="ui secondary button" href="#/new-narrative">
          Add a new narrative
        </a>
      </>
    )
  }
}

export default HomeIndex

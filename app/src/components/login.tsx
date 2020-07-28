import React from 'react'
import GoogleLogin from 'react-google-login'
import { putItem } from '../lib/storage'
import Loading from './loading'
import { postToken } from '../lib/model-loader'

const googleClientId =
  'YOUR_GOOGLE_CLIENT_ID'

interface IProps {
  onSuccess: () => void
}

const LogIn = class extends React.Component<IProps> {
  state = {
    loading: false
  }

  onSuccess = (user: any) => {
    this.setState({ loading: true })
    console.log(user)
    postToken(user.tokenId)
      .then(this.handleBearerToken)
      .catch(this.onFailure)
  }

  handleBearerToken = (token: { token: string }) => {
    putItem('token', token.token)
    this.props.onSuccess()
  }

  onFailure = () => {
    this.setState({ loading: false })
  }

  render() {
    if (this.state.loading) return <Loading />
    return (
      <GoogleLogin
        clientId={googleClientId}
        onSuccess={this.onSuccess}
        onFailure={this.onFailure}
        cookiePolicy="single_host_origin"
      />
    )
  }
}

export default LogIn

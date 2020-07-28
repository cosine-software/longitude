import React from "react";
import GoogleLogin from "react-google-login";
import { putItem } from "../lib/storage";
import Loading from "./loading";
import { postToken } from "../lib/model-loader";

const googleClientId =
  "YOUR_GOOGLE_CLIENT_ID";

interface IProps {
  onSuccess: () => void;
}

const LogIn = class extends React.Component<IProps> {
  state = {
    loading: false,
  };

  onSuccess = async (user: any) => {
    this.setState({ loading: true });
    try {
      const token = await postToken(user.tokenId);
      this.handleBearerToken(token);
    } catch {
      this.onFailure();
    }
  };

  onFailure = () => this.setState({ loading: false });

  handleBearerToken = (token: { token: string }) => {
    putItem("token", token.token);
    this.props.onSuccess();
  };

  render() {
    if (this.state.loading) return <Loading />;
    return (
      <GoogleLogin
        clientId={googleClientId}
        onSuccess={this.onSuccess}
        onFailure={this.onFailure}
        cookiePolicy="single_host_origin"
      />
    );
  }
};

export default LogIn;

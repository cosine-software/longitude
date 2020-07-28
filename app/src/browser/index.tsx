import React from "react";
import Loading from "../components/loading";
import { UserModel } from "../lib/models";

interface IProps {
  teamId: string;
  rosterId: string;
  user: UserModel;
  year: number;
  week: number;
}

interface IState {
  loading: boolean;
}

const BrowserIndex = class extends React.Component<IProps, IState> {
  constructor(props: IProps) {
    super(props);
    this.state = {
      loading: true,
    };
  }
  render() {
    if (this.state.loading) return <Loading />;
    return (
      <>
        <h1>
          Week {this.props.week} {this.props.year}
        </h1>
      </>
    );
  }
};

export default BrowserIndex;

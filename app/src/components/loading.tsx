import React from "react";

const Loading: React.FunctionComponent = () => (
  <div className="ui segment">
    <div className="ui active inverted dimmer">
      <div className="ui text loader">Loading...</div>
    </div>
    <div className="ui placeholder">
      <div className="line"></div>
      <div className="line"></div>
      <div className="line"></div>
      <div className="line"></div>
      <div className="line"></div>
    </div>
  </div>
);

export default Loading;

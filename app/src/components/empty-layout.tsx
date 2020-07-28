import React from "react";

const EmptyLayout: React.FunctionComponent = (props) => (
  <div className="ui basic segment">{props.children}</div>
);

export default EmptyLayout;

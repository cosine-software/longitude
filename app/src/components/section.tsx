import React from "react";

const SectionComponent: React.FunctionComponent = (props) => (
  <div className="ui segments">
    <div className="ui segment blue">{(props.children as any)[0]}</div>
    <div className="ui segment secondary">{(props.children as any)[1]}</div>
  </div>
);

export default SectionComponent;

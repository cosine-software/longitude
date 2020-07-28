import React from "react";

interface IProps {
  value: boolean;
  onChange: (value: boolean) => void;
  label: string;
}

interface IState {
  value: boolean;
}

const CheckboxComponent = class extends React.Component<IProps, IState> {
  constructor(props: IProps) {
    super(props);
    this.state = { value: this.props.value };
  }

  handleClick = () => {
    const value = !this.state.value;
    this.setState({ value });
    this.props.onChange(value);
  };

  render() {
    const checked = this.state.value ? "checked" : "";
    return (
      <div className={`ui checkbox ${checked}`} onClick={this.handleClick}>
        <input
          type="checkbox"
          tabIndex={0}
          className="hidden"
          checked={this.state.value}
          onChange={() => {}}
        />
        <label>{this.props.children || this.props.label}</label>
      </div>
    );
  }
};

export default CheckboxComponent;

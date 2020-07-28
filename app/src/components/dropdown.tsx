import React, { ChangeEvent } from "react";

export class NameValuePair<T> {
  constructor(name: string, value: T) {
    this.name = name;
    this.value = value;
  }
  name: string;
  value: T;
}

interface IProps<T> {
  value: T;
  options: NameValuePair<T>[];
  onChange: (selectedValue: T) => void;
  style?: any;
}

export const DropdownComponent = class<T> extends React.Component<IProps<T>> {
  handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const index = parseInt(event.target.value);
    this.props.onChange(this.props.options[index].value);
  };

  renderItem = (pair: NameValuePair<T>, index: number) => {
    return (
      <option
        key={index}
        value={index}
        selected={pair.value === this.props.value}
      >
        {pair.name}
      </option>
    );
  };
  render() {
    return (
      <select
        className="ui dropdown"
        onChange={this.handleChange}
        style={this.props.style}
      >
        {this.props.options.map(this.renderItem)}
      </select>
    );
  }
};

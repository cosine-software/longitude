import React from "react";
import Checkbox from "./checkbox";

export class PickedItem<T> {
  constructor(value: T, name: string, selected: boolean) {
    this.value = value;
    this.name = name;
    this.selected = selected;
  }
  value: T;
  name: string;
  selected: boolean;
}

interface IProps<T> {
  items: PickedItem<T>[];
  onChange: (item: T, value: boolean) => void;
}

export const PickerComponent = class<T> extends React.Component<IProps<T>> {
  renderCapability = (item: PickedItem<T>, index: number) => {
    const handleChange = (value: boolean) =>
      this.props.onChange(item.value, value);
    return (
      <div key={index}>
        <Checkbox
          label={item.name}
          value={item.selected}
          onChange={handleChange}
        />
      </div>
    );
  };

  render() {
    return (
      <div className="ui segment">
        {this.props.items.map(this.renderCapability)}
      </div>
    );
  }
};

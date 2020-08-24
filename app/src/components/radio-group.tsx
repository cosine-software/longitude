import React from 'react'

interface IProps {
  values: string[]
  value: string
  onChange: (value: string) => void
}

class RadioGroup extends React.Component<IProps> {
  group = new Date().getTime().toString()

  handleChange = this.props.onChange

  render() {
    return (
      <>
        {this.props.values.map(x => {
          return (
            <div className="field" key={x}>
              <div
                className="ui radio checkbox"
                onClick={this.handleChange.bind(null, x)}
              >
                <input
                  type="radio"
                  checked={x === this.props.value}
                  className="hidden"
                  onChange={() => {}}
                  radioGroup={this.group}
                />
                <label>{x}</label>
              </div>
            </div>
          )
        })}
      </>
    )
  }
}

export default RadioGroup

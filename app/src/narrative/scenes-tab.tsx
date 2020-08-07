import React from 'react'
import { INarrativeProps } from './INarrativeProps'

interface IState {}

class ScenesTab extends React.Component<INarrativeProps, IState> {
  render() {
    return (
      <table className="ui padded table">
        <tbody>
          <tr>
            <td>scenes</td>
          </tr>
        </tbody>
      </table>
    )
  }
}

export default ScenesTab

import React from 'react'
import LogIn from './components/login'

const App = class extends React.Component {
  handleOnSuccess = () => {
    console.log('success')
  }

  render() {
    return (
      <div className="App">
        <header className="App-header">
          <LogIn onSuccess={this.handleOnSuccess} />
        </header>
      </div>
    )
  }
}

export default App

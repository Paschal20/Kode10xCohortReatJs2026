import React, { Component } from 'react'
import LifecycleB from './LifecycleB'

class LifecycleA extends Component {
  constructor(props) {
    super(props)
    this.state = {
      display: true // Control whether Child B is visible
    }
  }

  toggleChild = () => {
    this.setState({
      display: !this.state.display
    })
  }

  render() {
    console.log('LifecycleA render')
    return (
      <div>
        <h1>Parent A</h1>
        <button onClick={this.toggleChild}>Toggle Child B</button>
        {/* If display is true, show LifecycleB. If false, it unmounts. */}
        {this.state.display && <LifecycleB />}
      </div>
    )
  }
}

export default LifecycleA
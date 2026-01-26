import React, { Component } from 'react'

class LifecycleB extends Component {
  constructor(props) {
    super(props)
    console.log('LifecycleB constructor')
  }

  componentDidMount() {
    console.log('LifecycleB componentDidMount')
  }

  // This runs right before the component disappears
  componentWillUnmount() {
    console.log('LifecycleB componentWillUnmount (Cleanup phase)')
  }

  render() {
    console.log('LifecycleB render')
    return (
      <div style={{ border: '1px solid red', padding: '10px' }}>
        <h2>Child B</h2>
      </div>
    )
  }
}

export default LifecycleB
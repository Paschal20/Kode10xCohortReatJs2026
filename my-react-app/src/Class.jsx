/**@jsxImportSource @emotion/react */
import "./App.css";

import React from 'react';

class Welcome extends React.Component { // Inheritance
  render() { // A method within the class
   
    return <h1>Hello {this.props.name}</h1>;
  }
}

class MyButton extends React.Component {
  constructor(props) {
    super(props);
    this.state = { active: false,name: "Zainab" };
  }
  render() {
    return (
        <div>
            <div>{this.state.name}</div>
            <div>{this.state.active ? "Active" : "Inactive"}</div>
             <button onClick={this.state.active ? () => this.setState({ active: false }) : () => this.setState({ active: true })}>Click Me</button>
              <button onClick={() => this.setState({ name: "Paschal" })}>click2</button>
        </div>
    )
   
  }
}

export default MyButton;





function App() {
  return (
    <>
     <Welcome name="John" />
    </>
  );
}


// function Boy(props){
//     return(
//         <>
//         <h1>My name is {props.name} of age {props.age}</h1>
//         </>
//     )
// }


// function Family(){
//     return(
//         <>
//         <Boy  name="John" age="20" />
//         <Boy name="Jane" age="20" />
//         <Boy name="Bob" age="20" />
//         </>
//     )
// }

export {App};

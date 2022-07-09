import { Component } from "react";

import logo from "./logo.svg";
import "./App.css";

class App extends Component {
  constructor() {
    super();

    this.state = {
      monsters: [],
    };
  }

  // to get the data from the api put in componentdidmount
  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((users) =>
        this.setState(
          () => {
            return { monsters: users };
          },
          () => {
            console.log(this.state);
          }
        )
      );
  }

  render() {
    return (
      <div className="App">
        {this.state.monsters.map((monster) => {
          return (
            // using keys to differentiate better the elements => better performance
            <div key={monster.key}>
              <h1>{monster.name}</h1>
            </div>
          );
        })}
      </div>
    );
  }

  // render() {
  //   return (
  //     <div className="App">
  //       <header className="App-header">
  //         <img src={logo} className="App-logo" alt="logo" />
  //         <p>
  //           Hello {this.state.name.firstName} {this.state.name.lastName}, I work
  //           at {this.state.company}
  //         </p>
  //         <button
  //           // state deals with our current this.state, props with our components
  //           onClick={(state, props) => {
  //             // NOTE: ideal way of writting the setState (function + the callback)
  //             this.setState(
  //               () => {
  //                 return { name: { firstName: "Andrei", lastName: "Neagoie" } };
  //               },
  //               // callback function => once it finished the first f run this callback
  //               () => {
  //                 console.log(this.state);
  //               }
  //             );
  //           }}
  //         >
  //           Change Name
  //         </button>
  //       </header>
  //     </div>
  //   );
  // }
}

export default App;

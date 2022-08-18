import { useState, useEffect, ChangeEvent } from "react";

import CardList from "./components/card-list/card-list.component";
import SearchBox from "./components/search-box/search-box.component";

import { getData } from "./utils/data.utils";

import "./App.css";

export type Monster = {
  id: string;
  name: string;
  email: string;
};

const App = () => {
  // the first one that runs
  // constructor() {
  //   super();

  //   this.state = {
  //     monsters: [],
  //     searchField: "",
  //   };
  // }
  const [searchField, setSearchField] = useState("");
  const [monsters, setMonsters] = useState<Monster[]>([]);
  const [filteredMonsters, setfilteredMonsters] = useState(monsters);

  // to get the data from the api put in componentdidmount
  // runs after renderer
  // componentDidMount() {
  //   fetch("https://jsonplaceholder.typicode.com/users")
  //     .then((response) => response.json())
  //     .then((users) =>
  //       this.setState(() => {
  //         return { monsters: users };
  //       })
  //     );
  // }

  useEffect(() => {
    const fetchUsers = async () => {
      const users = await getData<Monster[]>(
        "https://jsonplaceholder.typicode.com/users"
      );
      setMonsters(users);
    };
    fetchUsers();
  }, []);

  // NOTE: optimization, we don't need to re-render anonymous functions
  useEffect(() => {
    const newFilteredMonsters = monsters.filter((monster) => {
      return monster.name.toLocaleLowerCase().includes(searchField);
    });
    setfilteredMonsters(newFilteredMonsters);
  }, [monsters, searchField]);
  // runs after consturctor, renders the initial ui
  // (re-renders components because state changed)
  // render() {
  //   // NOTE: optimization: more readable
  //   const { monsters, searchField } = this.state;
  //   const { onSearchChange } = this;

  //   const filteredMonsters = monsters.filter((monster) =>
  //     monster.name.toLowerCase().includes(searchField)
  //   );
  const onSearchChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const searchFieldString = event.target.value.toLocaleLowerCase();
    setSearchField(searchFieldString);
  };

  // rerenders when setstate is called or when react component props change
  return (
    <div className="App">
      <h1 className="app-title">Monsters Rolodex</h1>
      <SearchBox
        onChangeHandler={onSearchChange}
        placeholder="search monsters"
        className="monsters-search-box"
      />
      <CardList monsters={filteredMonsters} />
    </div>
  );
};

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

export default App;

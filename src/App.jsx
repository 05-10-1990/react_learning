import Header from "./Header";
import Learnjsx from "./LearnjsxComponent";
import Login,{ Remember,Profile,Setting, UserKey } from "./UserComponent";
import Todo from "./Todo";
import { createElement } from "react"; // Without Jsx
function App(){
  return (
    <div>
      <Header />
      <h1>Hello</h1>
      <h1>code Step by Step</h1>
      <Fruit />
      <Fruites />
      <WithoutReact />
      <Todo/>
    </div>
  );
}

function Fruites(){
  return (
    <div>
      <h1>Fruite Component 2</h1>
      <Login/>
      <Remember/>
      <Profile/>
      <Setting/>
      <h3>{UserKey}</h3>
      <h1>Learn Jsx </h1>
      <Learnjsx />
    </div>
  )
}

export default App

function Fruit(){
  return (
    <div>
      <h1>Fruti : {sum()}</h1>
    </div>
  )
}

function sum(){
  return 10 + 10;
}

// Without React Jsx
function WithoutReact(){
  return createElement("div",{id:"rootDiv"},createElement("h1",{class:'h1tag'},"Without React"));
}




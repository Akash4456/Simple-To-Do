import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import TodoConatiner from "./components/todoConatiner";
import InputContainer from "./components/inputContainer";

function App() {
  const [inputVal, setInputVal] = useState("");

  const [todos, setTodos] = useState([]);

  function writeTodo(e) {
    setInputVal(e.target.value);
  }

  function addTodo() {
    if (inputVal != "") {
      setTodos((prevTodos) => [...prevTodos, inputVal]);
      setInputVal("");
    }
  }

  function delTodo(todoIndex) {
    setTodos((prevTodos) =>
      prevTodos.filter((prevTodos, prevTodoIndex) => {
        return prevTodoIndex != todoIndex;
      })
    );
  }

  return (
    <>
      <main>
        <h1>To Do List</h1>
        <InputContainer
          inputVal={inputVal}
          writeTodo={writeTodo}
          addTodo={addTodo}
        />
        <TodoConatiner todos={todos} delTodo = {delTodo}/>
      </main>
    </>
  );
}

export default App;

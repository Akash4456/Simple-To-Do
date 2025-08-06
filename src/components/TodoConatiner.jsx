import React from "react";
import Todo from "./Todo";
function TodoConatiner({todos , delTodo}) {
  return (
    <div className="container">
      {todos.map((todo , index)=>{
        return(
            <Todo Todo = {todo} index={index} delTodo = {delTodo}/>
        )
      })}
    </div>
  );
}

export default TodoConatiner;

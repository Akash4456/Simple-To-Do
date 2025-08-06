import React from 'react'

function Todo({Todo , index , delTodo}) {
  return (
    <div className="to-do">
        <p>{Todo}</p>
        <div className="action">
          <input type="checkbox" />
          <button onClick={()=> delTodo(index)}>Delete</button>
        </div>
    </div>
  )
}

export default Todo
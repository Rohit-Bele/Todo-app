import { useState } from 'react'
import './App.css'

function App() {
  const [title, Settitle] = useState("");
  const [description, Setdescription] = useState("");
  const [todos, setTodos] = useState([]);

  const addtask = () => {
    const newTodo = { 
      id: Date.now(),
      title: title,
      description: description
    };
    setTodos([...todos, newTodo]);

    // reset inputs after adding
    Settitle("");
    Setdescription("");
  };

const removetask = (id) => {
  setTodos(todos.filter((todo) => todo.id !== id));
};


  return (
    <div className='main_container'>
      <div>
        <h1>My Todo</h1>
        <div>
          <input 
            type="text" 
            value={title}
            placeholder='Enter title name'
            onChange={(e) => Settitle(e.target.value)} 
          />

          <textarea
            value={description}
            placeholder="Enter task description"
            onChange={(e) => Setdescription(e.target.value)} 
          ></textarea>

          <button onClick={addtask}>Add Task</button>
        </div>

        <ul>
          {todos.map(todo => (
            <li key={todo.id}>
              <strong>{todo.title}</strong> - {todo.description} <button onClick={()=>{removetask(todo.id)}}>Done</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App;

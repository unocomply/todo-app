import React, {useState} from 'react';
import './App.css';

function App() {
  const[input, setInput] = useState('');
  const[tasks, setTasks] = useState([]);

  const addTask = () => {
    if(input.trim() === '')  return;
    
    setTasks([...tasks, input]);
    setInput('');
  };

  const deleteTask = (indexToDelete) => {
    const newTasks = tasks.filter((task, index) => index !== indexToDelete);
    setTasks(newTasks);
  }; 
  return (
    <div className="App">
      <h1>To-Do List</h1>

    <div className="input-section">
      <input
        type="text"
        placeholder="Enter a task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>
    </div>

    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          <span>{task}</span>
          <button onClick={() => deleteTask(index)}>Delete</button>
        </li>
      ))}
    </ul>
  </div>

  );
}

export default App;

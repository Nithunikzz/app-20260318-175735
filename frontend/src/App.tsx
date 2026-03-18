import React, { useState, useEffect } from 'react';
import './App.css';
function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/todos`)
     .then(response => response.json())
     .then(data => setTodos(data));
  }, [setTodos, process.env.REACT_APP_API_URL]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch(`${process.env.REACT_APP_API_URL}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: input }),
    })
     .then(() => {
        setTodos([...todos, { text: input }]);
        setInput('');
      });
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text' value={input} onChange={e => setInput(e.target.value)} />
        <button type='submit'>Add Todo</button>
      </form>
      <ul>
        {todos.map((todo, index) => <li key={index}>{todo.text}</li>)}
      </ul>
    </div>
  );
}

export default App;
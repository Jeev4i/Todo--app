import { useState, useEffect } from 'react';
import './index.css';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');

  const fetchTodos = async () => {
    try {
      const res = await fetch('http://localhost:8000/todos');
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await fetch('http://localhost:8000/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title }),
      });
      setTitle('');
      fetchTodos();
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const toggleTodo = async (id, currentStatus) => {
    try {
      await fetch(`http://localhost:8000/todos/${id}`, {
        method: 'PATCH',
      });
      fetchTodos();
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await fetch(`http://localhost:8000/todos/${id}`, {
        method: 'DELETE',
      });
      fetchTodos();
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="app-container">
      <div className="todo-widget">
        <div className="header">
          <h1>Tasks</h1>
          <span className="stats">{completedCount} of {todos.length} completed</span>
        </div>
        
        <form onSubmit={addTodo} className="todo-form">
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="What needs to be done?" 
            autoFocus
          />
          <button type="submit" disabled={!title.trim()}>Add</button>
        </form>

        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <label className="checkbox-container">
                <input 
                  type="checkbox" 
                  checked={todo.completed} 
                  onChange={() => toggleTodo(todo.id, todo.completed)} 
                />
                <span className="checkmark"></span>
              </label>
              
              <span className="todo-title">{todo.title}</span>
              
              <button 
                className="delete-button" 
                onClick={() => deleteTodo(todo.id)}
                aria-label="Delete todo"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </li>
          ))}
          {todos.length === 0 && (
            <li className="empty-state">No tasks yet. Add one above!</li>
          )}
        </ul>
      </div>
    </div>
  );
}

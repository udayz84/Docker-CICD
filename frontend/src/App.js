import { useEffect, useState } from 'react';
import './App.css';

const STORAGE_KEY = 'todos';

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');
  const [backendMsg, setBackendMsg] = useState('Connecting to backend...');

  useEffect(() => {
    const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5001';
    fetch(`${apiUrl}/api/message`)
      .then((res) => res.json())
      .then((data) => setBackendMsg(data.message))
      .catch(() => setBackendMsg('Backend unreachable'));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setTodos([...todos, { id: Date.now(), text: value, done: false }]);
    setText('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.done));
  };

  const visibleTodos = todos.filter((t) => {
    if (filter === 'active') return !t.done;
    if (filter === 'completed') return t.done;
    return true;
  });

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="App">
      <div className="todo">
        <h1>My To-Dos</h1>
        <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '-8px' }}>
          {backendMsg}
        </p>

        <form className="todo-form" onSubmit={addTodo}>
          <input
            className="todo-input"
            type="text"
            placeholder="What needs to be done?"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="todo-add" type="submit">
            Add
          </button>
        </form>

        <ul className="todo-list">
          {visibleTodos.length === 0 && (
            <li className="todo-empty">Nothing here yet.</li>
          )}
          {visibleTodos.map((todo) => (
            <li key={todo.id} className={todo.done ? 'todo-item done' : 'todo-item'}>
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
              </label>
              <button
                className="todo-delete"
                onClick={() => deleteTodo(todo.id)}
                aria-label="Delete todo"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        <div className="todo-footer">
          <span>{remaining} left</span>
          <div className="todo-filters">
            {['all', 'active', 'completed'].map((f) => (
              <button
                key={f}
                className={filter === f ? 'filter active' : 'filter'}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <button className="todo-clear" onClick={clearCompleted}>
            Clear completed
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

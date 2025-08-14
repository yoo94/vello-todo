import React from 'react';
import TodoList from './components/TodoList';
import Timer from './components/Timer';
import Notes from './components/Notes';
import ClipboardList from './components/ClipboardList';
import './styles/modern.css';

const App: React.FC = () => {
  return (
    <div className="popup-container">
      <h1 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        vello Todo App
        <span style={{ fontSize: '0.3em', marginLeft: '4px', fontWeight: 'normal' }}>
          <a
            href="https://github.com/yoo94"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'inherit', textDecoration: 'underline' }}
          >
            Made by yoo94
          </a>
        </span>
      </h1>
      <Timer />
      <TodoList />
      <Notes />
      <ClipboardList />
    </div>
  );
};

export default App;
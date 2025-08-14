import React, { useState, useEffect } from 'react';
import { Todo } from '../../types';

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState<string>('');
  const [newDueDate, setNewDueDate] = useState<string>('');

  // 기본 날짜/시간을 현재 시간 + 1시간으로 설정
  useEffect(() => {
    const now = new Date();
    now.setHours(now.getHours() + 1);
    // datetime-local input에 맞는 형식으로 변환
    const defaultDateTime = now.toISOString().slice(0, 16);
    setNewDueDate(defaultDateTime);
  }, []);

  // LocalStorage에서 todos 불러오기
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      const parsedTodos = JSON.parse(savedTodos);
      // Date 문자열을 Date 객체로 변환
      const todosWithDates = parsedTodos.map((todo: any) => ({
        ...todo,
        dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined
      }));
      setTodos(todosWithDates);
    }
  }, []);

  // todos 변경 시 localStorage에 저장
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (newTodo.trim()) {
      const newTodoObj: Todo = {
        id: Date.now().toString(),
        title: newTodo,
        completed: false,
        dueDate: newDueDate ? new Date(newDueDate) : undefined
      };
      setTodos([...todos, newTodoObj]);
      setNewTodo('');
      // 새 할 일 추가 후 기본값을 다시 현재시간 + 1시간으로 설정
      const now = new Date();
      now.setHours(now.getHours() + 1);
      const defaultDateTime = now.toISOString().slice(0, 16);
      setNewDueDate(defaultDateTime);
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 시간에 따른 색상 계산 함수 - 더 세밀한 색상 변화
  const getTodoColor = (todo: Todo) => {
    if (todo.completed) return '#90EE90'; // 완료된 항목은 연한 초록색
    if (!todo.dueDate) return '#ffffff'; // 날짜가 없으면 기본 색상

    const now = new Date();
    const timeDiff = todo.dueDate.getTime() - now.getTime();
    const minutesLeft = timeDiff / (1000 * 60);

    // 지난 항목은 진한 빨간색
    if (minutesLeft < 0) return '#FF4444';

    // 30분 이하부터 색상 변화 시작 - 1분마다 점점 더 빨간색
    if (minutesLeft <= 30) {
      // 30분(100% 연한색) -> 0분(100% 진한색)
      const ratio = Math.max(0, minutesLeft / 30); // 0~1 사이 값
      const red = Math.round(255 - (ratio * 100)); // 155~255
      const green = Math.round(100 + (ratio * 155)); // 100~255
      const blue = Math.round(100 + (ratio * 155)); // 100~255
      
      return `rgb(${red}, ${green}, ${blue})`;
    }

    // 30분~60분: 연한 노간색
    if (minutesLeft <= 60) return '#FFF8DC';
    
    // 60분~24시간: 연한 파란색
    if (minutesLeft <= 1440) return '#E6F3FF';
    
    // 24시간 이상: 기본 색상
    return '#ffffff';
  };

  const formatDueDate = (date: Date) => {
    return date.toLocaleString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // 기한 빠른 순으로 정렬 (완료되지 않은 것 우선, 그 다음 기한 순)
  const sortedTodos = [...todos].sort((a, b) => {
    // 완료된 항목은 아래로
    if (a.completed && !b.completed) return 1;
    if (!a.completed && b.completed) return -1;
    
    // 둘 다 완료되었거나 둘 다 완료되지 않은 경우, 기한 순으로 정렬
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    
    return a.dueDate.getTime() - b.dueDate.getTime();
  });

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '16px',
      padding: '20px',
      marginBottom: '24px',
      color: 'white',
      boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)'
    }}>
      <h2 style={{ 
        margin: '0 0 16px 0', 
        fontSize: '20px', 
        fontWeight: '600',
        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        Todo List
      </h2>
      
      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="새 할 일을 입력하세요"
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          style={{
            width: '100%',
            padding: '12px',
            border: 'none',
            borderRadius: '8px',
            marginBottom: '10px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            color: '#333',
            fontSize: '14px'
          }}
        />
        
        <input
          type="datetime-local"
          value={newDueDate}
          onChange={(e) => setNewDueDate(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            border: 'none',
            borderRadius: '8px',
            marginBottom: '10px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            color: '#333',
            fontSize: '14px'
          }}
        />
        
        <button 
          onClick={addTodo}
          style={{
            background: 'rgba(255, 255, 255, 0.9)',
            color: '#667eea',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 20px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s',
            width: '100%'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Add Todo
        </button>
      </div>

      <div style={{ 
        maxHeight: '400px', 
        overflowY: 'auto',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '10px',
        padding: '10px',
        background: 'rgba(255, 255, 255, 0.05)',
        marginTop: '10px'
      }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {sortedTodos.map(todo => (
            <li 
              key={todo.id}
              style={{
                backgroundColor: getTodoColor(todo),
                padding: '10px',
                margin: '5px 0',
                borderRadius: '5px',
                border: '1px solid #ddd',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <div>
                  <span style={{ 
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    fontWeight: 'bold',
                    color: '#333'
                  }}>
                    {todo.title}
                  </span>
                  {todo.dueDate && (
                    <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                      Due: {formatDueDate(todo.dueDate)}
                    </div>
                  )}
                </div>
              </div>
              <button 
                onClick={() => deleteTodo(todo.id)} 
                style={{ 
                  marginLeft: '10px',
                  background: '#ff4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '4px 8px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;

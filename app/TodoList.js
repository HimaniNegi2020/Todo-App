'use client';

import { Box, Button, TextField } from '@mui/material';
import { useEffect, useState } from 'react';

export const TodoList = () => {
  const [todoList, setTodoList] = useState([]);
  const [todoValue, setTodoValue] = useState('');

  useEffect(() => {
    const FetchTodoList = async () => {
      const responseList = await fetch(
        'https://jsonplaceholder.typicode.com/todos?_limit=10'
      );
      const modifyResponse = await responseList.json();
      setTodoList(modifyResponse);
    };

    FetchTodoList();
  }, []);

  const addTodoTask = () => {
    if (!todoValue.trim()) return;

    const newTodo = {
      id: Date.now(),
      title: todoValue,
      completed: false,
    };

    setTodoList((prev) => [...prev, newTodo]);
    setTodoValue('');
  };

  const deleteTodo = (id) => {
    const updatedTodoList = todoList.filter((todo) => todo.id !== id);
    setTodoList(updatedTodoList);
  };

  return (
    <>
      <Box
        sx={{
          maxWidth: 600,
          margin: '40px auto',
          padding: 3,
          boxShadow: 3,
          borderRadius: 2,
          backgroundColor: '#fff',
        }}
      >
        <h1
          style={{
            textAlign: 'center',
            fontSize: '28px',
            fontWeight: 'bold',
            color: '#1976d2',
            marginBottom: '25px',
          }}
        >
          Todo List
        </h1>

        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
          }}
        >
          {todoList.map((todo) => (
            <li
              key={todo.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 0',
                borderBottom: '1px solid #eee',
              }}
            >
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <input type="checkbox" checked={todo.completed} readOnly />
                <span
                  style={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#999' : '#000',
                  }}
                >
                  {todo.title}
                </span>
              </div>

              <Button
                variant="contained"
                style={{
                  backgroundColor: '#d32f2f',
                  color: '#fff',
                  border: 'none',
                  padding: '5px 12px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      </Box>

      <Box display="flex" gap={2} justifyContent="center" alignItems="center">
        <TextField
          size="small"
          label="Enter task..."
          variant="outlined"
          value={todoValue}
          onChange={(e) => setTodoValue(e.target.value)}
        />
        <Button
          variant="contained"
          sx={{
            px: 3,
            textTransform: 'none',
            fontWeight: 'bold',
            border: 'none',
            padding: '5px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
          onClick={addTodoTask}
        >
          ADD
        </Button>
      </Box>
    </>
  );
};

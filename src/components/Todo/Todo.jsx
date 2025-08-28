import React from 'react';
import Input from "../Input.jsx";
import './Todo.scss'
import CloseIcon from '@mui/icons-material/Close';
import IconButton from '@mui/material/IconButton';

const Todo = ({todo, onChange, onClick}) => {
    return (
        <div className={`todo-container ${todo.completed ? 'completed' : ''}`}>
            <label className='custom-checkbox'>
                <Input
                    onChange={() => onChange(todo.id)}
                    type="checkbox"
                    checked={todo.completed}
                />
                <span className="checkmark"></span>
                <p>{todo.title}</p>
            </label>
            <IconButton
                aria-label="delete todo"
                color="error"
                onClick={() => onClick(todo.id)}>
                <CloseIcon/>
            </IconButton>
        </div>
    );
};

export default Todo;

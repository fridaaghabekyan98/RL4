import './App.css'
import {useState} from "react";
import Todo from "./components/Todo/Todo.jsx";
import Form from "./components/Form.jsx";

function App() {

    const [todoList, setTodoList] = useState([{
        id: 1,
        title: 'Todo 1',
        completed: false
    }])

    const [todoTitle, setTodoTitle] = useState('')

    let addTodo = (title) => {
        if (!title.trim()) return
        setTodoList([...todoList, {
            id: todoList.length + 1,
            title: title,
            completed: false
        }])
    }

    let onSubmit = (e) => {
        e.preventDefault();
        addTodo(todoTitle);
        setTodoTitle('');
    }

    let onTodoTitleChange = (e) => setTodoTitle(e.target.value)

    let onTodoListChange = (id) => {
        setTodoList(prevState => prevState.map(todo => {
            if (todo.id === id) {
                return {...todo, completed: !todo.completed}
            }
            return todo
        }))
    }

    let onTodoRemove = (id) => {
        setTodoList(prevState => prevState.filter(todo => todo.id !== id))
    }


    return (
        <div className='todo-app'>
            <Form onSubmit={onSubmit} todoTitle={todoTitle} onChange={onTodoTitleChange} placeholder='Add Todo'/>
            {
                todoList.map((todo) => {
                    return <Todo key={todo.id} todo={todo} onChange={onTodoListChange} onClick={onTodoRemove}/>
                })
            }

        </div>
    )
}

export default App

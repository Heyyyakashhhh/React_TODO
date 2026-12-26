import { useState , useEffect } from 'react'
import { TodoProvider } from './context'

import './App.css'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (todo)=>{
    setTodos((prev) => [ {id : Date.now() , ...todo} , ...prev ])
  }

  const updateTodo = (id , todo)=>{
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo , ...todo} : prevTodo))
  }

  const deleteTodo =(id)=>{
    setTodos((prev)=> prev.filter((prevTodo)=> prevTodo.id !==id ))
  }

  const toggleComplete = (id)=>{
    setTodos((prev)=> prev.map((prevTodos) => prevTodos.id === id ?  {...prevTodos , completed : !prevTodos.completed}: prevTodos))
  }

  //Get todos from local storage when the component mounts
  useEffect(()=>{
    const getTodos = JSON.parse(localStorage.getItems('todos'))
    if(todos && todos.length >0) setTodos(getTodos)

  },[])


  useEffect(()=>{
    localStorage.setItem('todos' , JSON.stringify(todos))

  },[todos])
  return (
    <TodoProvider value={{todos, addTodo , updateTodo , deleteTodo , toggleComplete}}>
    
<div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                       
                    </div>
                </div>
            </div>

    </TodoProvider>
  )
}

export default App

import { useState , useEffect } from 'react'
import { TodoProvider } from './context'

import './App.css'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import ThemeBtn from './components/ThemeBtn'
function App() {
  //State to hold the list of todos
  const [todos, setTodos] = useState([])
  const [themeMode  , setThemeMode] =useState('dark')

  const lightMode =()=>{
    setThemeMode('light')
  }

  const darkMode =()=>{
    setThemeMode('dark')
  }



  //Add a new todo to the list
  const addTodo = (todo)=>{
    setTodos((prev) => [ {id : Date.now() , ...todo} , ...prev ])
  }
 //Update an existing todo in the list
  const updateTodo = (id , todo)=>{
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo , ...todo} : prevTodo))
  }
  //Delete a todo from the  list
  const deleteTodo =(id)=>{
    setTodos((prev)=> prev.filter((prevTodo)=> prevTodo.id !==id ))
  }
  
  //Toggle the completed status of a todo
  const toggleComplete = (id)=>{
    setTodos((prev)=> prev.map((prevTodos) => prevTodos.id === id ?  {...prevTodos , completed : !prevTodos.completed}: prevTodos))
  }

  //Get todos from local storage when the component mounts
  useEffect(()=>{
    const getTodos = JSON.parse(localStorage.getItem('todos')) 
    if(todos && todos.length >0) setTodos(getTodos)

  },[])

 //Save todos to local storage whenever the todos state changes
  useEffect(()=>{
localStorage.setItem('todos' , JSON.stringify(todos))

  },[todos])
 
return (
  <TodoProvider value={{
    todos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    themeMode,
    lightMode,
    darkMode
  }}>
    <div className={`min-h-screen py-8 transition-colors duration-300 ${
      themeMode === "dark"
        ? "bg-[#172842] text-white"
        : "bg-gray-100 text-gray-900"
    }`}>

      <div className="absolute right-4 top-4">
        <ThemeBtn />
      </div>

      <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3">

        <h1 className="text-2xl font-bold text-center mb-8 mt-2">
          Manage Your Todos
        </h1>

        <div className="mb-4">
          <TodoForm />
        </div>

        <div className="flex flex-wrap gap-y-3">
          {todos.map((todo) => (
            <div key={todo.id}>
              <TodoItem todo={todo} />
            </div>
          ))}
        </div>

      </div>
    </div>
  </TodoProvider>
)

}

export default App

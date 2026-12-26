import {useContext , createContext} from 'react'


//Create context enviornment
export const TodoContext = createContext({
    todos:[
        {
            id : 1,
            title : "Learn React",
            completed  :false
        }
    ] , 
    addTodo : (todo)=>{},
    updateTodo : (id, todo) => {},
    deleteTodo : (id)=> {},
    toggleComplete : (id)=>{},

    //Theme mode state and functions
    themeMode : 'light',
    darkMode : ()=>{},
    lightMode : ()=>{}
})





//Create provider component
export const TodoProvider = TodoContext.Provider


//Create custom hook to use context directly
export const useTodoContext = ()=>{
    return  useContext(TodoContext)
}
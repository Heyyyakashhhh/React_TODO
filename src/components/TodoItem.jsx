import React from 'react';
import { useState } from 'react';
import { useTodoContext } from '../context/TodoContext';

function TodoItem({ todo }) {

    const[isTodoEditable , setIsTodoEditable] = useState(false)
    const[todoMsg , setTodoMsg] = useState(todo.title)
    const { updateTodo , deleteTodo , toggleComplete , themeMode} = useTodoContext()


    const editTodo =()=>{
        updateTodo(todo.id , {...todo , title : todoMsg})
        setIsTodoEditable(false)

    }

    const toggleCompleted =()=>{
        toggleComplete(todo.id)
    }


    

    return (
        <div
            className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300
  ${
    todo.completed
      ? (themeMode === 'dark'
          ? 'bg-green-900 text-green-100'
          : 'bg-[#c6e9a7] text-black')
      : (themeMode === 'dark'
          ? 'bg-slate-700 text-white'
          : 'bg-[#ccbed7] text-black')
  }`}
        >
            <input
                type="checkbox"
                className="cursor-pointer"
                checked={todo.completed}
                onChange={toggleCompleted}
            />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg ${
                    isTodoEditable ? "border-black/10 px-2" : "border-transparent"
                } ${todo.completed ? "line-through" : ""}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />
            {/* Edit, Save Button */}
            <button
                className={`inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center ${themeMode === 'dark' ? 'bg-gray-700' : 'bg-gray-50'} shrink-0 disabled:opacity-50`}
                onClick={() => {
                    if (todo.completed) return;

                    if (isTodoEditable) {
                        editTodo();
                    } else setIsTodoEditable((prev) => !prev);
                }}
                disabled={todo.completed}
            >
                {isTodoEditable ? "📁" : "✏️"}
            </button>
            {/* Delete Todo Button */}
            <button
                className={`inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center ${themeMode==='dark' ?'bg-gray-700 text-white' : 'bg-gray-50 text-black'} shrink-0`}
                onClick={() => deleteTodo(todo.id)}
            >
                ❌
            </button>
        </div>
    );
}

export default TodoItem;

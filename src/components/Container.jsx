import React, { useEffect, useState } from 'react'

function Container() {


  const [todo, setTodo] = useState("")
  const [edit, setEdit] = useState(null)

  const [todoList, setTodoList] = useState(() => {
    return JSON.parse(localStorage.getItem("AllTodos")) || []
  })

  const handleSubmit = () => {
    if (edit !== null){
      const updatedList = [...todoList]
      updatedList[edit] = todo
      setTodoList(updatedList)
      setEdit(null)
    }else{
    setTodoList([todo, ...todoList])
    }
    setTodo("")
  }

  const handleDelete = (id) => {
    setTodoList(todoList.filter((_, i) => i !== id))
  }

  const handleEdit = (id) => {
   setTodo(todoList[id])
   setEdit(id)
  }

  useEffect(() => {
    console.log(todoList);
    localStorage.setItem("AllTodos", JSON.stringify(todoList))
  }, [todoList])



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">Todo List!</h1>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Add a new todo"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={handleSubmit} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow">Add</button>
        </div>
        <div>
          {
            todoList.length === 0
              ? <p className="text-gray-500 text-center">No todos yet!</p>
              : todoList.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center bg-gray-50 border rounded-lg p-2 mb-2">
                  <span className="text-gray-700">{item}</span>
                  <div className='flex gap-2'>
                    <button onClick={() => handleEdit(idx)} className=" text-white px-2 py-1 rounded">✏️</button>
                    <button onClick={() => handleDelete(idx)} className="text-white px-2 py-1 rounded">❌</button>
                  </div>

                </div>
              ))
          }
        </div>
      </div>
    </div>
  )
}


export default Container

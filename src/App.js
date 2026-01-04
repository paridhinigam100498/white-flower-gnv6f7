import { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [input, setInput] = useState("");
  const [todo, setTodos] = useState(()=>{
    const saved = localStorage.getItem("todo");
    return saved? JSON.parse(saved): [];
  }

  );
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  function handleClick() {
    if (!input.trim()) return;

    setTodos(prev => [
      ...prev,
      { id: Date.now(), text: input, completed: false }
    ]);
  
    setInput("");
  }

  function handleUpdate(id) {
    setTodos(prev =>
      prev.map(t =>
        t.id === id ? { ...t, text: editText } : t
      )
    );
    setEditId(null);
  }
 function deleteFun(id){
  setTodos(prev=>prev.filter(t=>
    t.id!== id
  ))
 }

 useEffect(()=>{
  localStorage.setItem("todo", JSON.stringify(todo))
 },[todo])

 function toggleComplete(id){

  setTodos(prev=>prev.map(t=>t.id ===id? {...t, completed:!t.completed}: t))
 
 }
  return (
    <>
      <h1>Todo List</h1>

      <input
        value={input}
        placeholder="Enter todo"
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleClick}>Add</button>

      <ul>
        {todo.map(i => (
          <li key={i.id}>
            <input type="checkbox" checked={i.completed} onChange={()=>toggleComplete(i.id)} />

            {editId === i.id ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <span
              style={{
                textDecoration: i.completed ? "line-through" : "none"
              }}
            >
              {i.text}
            </span>
            
            )}

            {editId === i.id ? (
              <button onClick={() => handleUpdate(i.id)}>Save</button>
            ) : (
              <button
                onClick={() => {
                  setEditId(i.id);
                  setEditText(i.text);
                }}
              >
                Edit
              </button>
            )}

<button onClick={() => deleteFun(i.id)}>Delete</button>

          </li>
        ))}
      </ul>
    </>
  );
}

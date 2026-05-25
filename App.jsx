import { useState,useEffect } from 'react'
import TodoInput from './components/TodoInput';
import TodoAddButton from './components/TodoAddButton';
import TodoList from './components/TodoList';
import './components/Styles/Todo.css';

function App() {
  
  const [text,setText] = useState('')
  
    const [todos,setTodos]= useState(() => {
    const savedtodos = localStorage.getItem('todos');
    return savedtodos ? JSON.parse(savedtodos) : [];
  });


   useEffect(() => {
    localStorage.setItem('todos',JSON.stringify(todos ))
  },[todos])


  function add(){
    if (text.trim() ==='') return;
    setTodos([...todos,text])
    setText('')
  }

  function onDelete(dex){
    const remove = todos.filter((text,index) => index !== dex)
    setTodos(remove)
  }

  return(
    <>

      <div className='maindiv'> 
        
        <div>

          <TodoInput 
            text={text}
            setText={setText}
          />

         <TodoAddButton
            add={add}
          />

        </div>

        <TodoList
          todos={todos} 
          onDelete={onDelete}
        />
        
      </div>
        

    </>
  )
  
}

export default App;

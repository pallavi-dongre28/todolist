import React, { useEffect, useState } from  'react'
// import { v4 as uuidv4 } from 'uuid';
import TaskTable from './TaskTable';
import Swal from 'sweetalert2'
import EditTask from './EditTask';
import moment from 'moment';
import './Tasktracker.css'
import { useNavigate } from 'react-router-dom';

const Tasktracker = () =>{
    
    const [todoList,setTodoList] = useState([]);
    const [input,setInput] =useState("")
    const [filteredList,setFilteredList] = useState([])
    const [showModel,setshowModel] =  useState(false);
    const [task,setTask] = useState([]);
    const [selectAll , setselectAll] = useState(false); 
    const navigate = useNavigate();
    console.log(filteredList)

    //For Pagination 
    const [currentPage,setCurrentPage] = useState(1);
    const itemPerPage = 10;

    //Calculate indexes
    const indexOfLastItem = currentPage * itemPerPage;
    const indexOfFirstItem = indexOfLastItem - itemPerPage;
    const currentItems = todoList?.slice(indexOfFirstItem,indexOfLastItem)
    
    console.log(currentItems);
    const totalPages = Math.ceil(todoList.length / itemPerPage);

    useState(()=>{
    setTodoList(currentItems)
    },[currentPage])



    // to add task in table
const addTodoTask =()=>{
        //id -uuid -include id with number ,symbol
        // const uuid = uuidv4();
        //date -gives a proper number format
    if(input !== ""){
        let newTodoList = [...todoList];
        const isExist = newTodoList.some((element) => {
            // It is for same task name is exist then 
            return element.task.toLowerCase().trim() === input.toLowerCase().trim()
        })
        if(isExist){
            alert("task is already exist");
        }else{
        let obj= { id:Date.now() ,task:input ,createdAt:moment(new Date()).format("l") };
        newTodoList = [...newTodoList,obj];

        setTodoList(newTodoList);
        localStorage.setItem("todoLists",JSON.stringify(newTodoList)); // it may goes to inspect applications -> local storage
        setInput("")
    }        
    }else{
            alert("Please enter something before pressing Enter!")
    }
      
} 
    // onclick enter then in tasktable
const handleKeyEvent = (event) =>{
    if(event.nativeEvent.key === 'Enter'){
    addTodoTask();
}
}

// delete task
const deleteTask = (taskid) =>{
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    const filteredList = todoList.filter((task) => task.id !== taskid)
    setTodoList(filteredList)
    setFilteredList(filteredList)
    // localStorage.setItem("todoLists",JSON.stringify(newTodoList));
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
}

// edit part 
const updateTask = (updateValue) =>{
  console.log(updateValue);
   const newList = todoList.map((task)=>{
    if(task.id === updateValue.id){
        return updateValue;
    }else{
        return task;
    }
  })
  setTodoList(newList);
  setshowModel(false)
}

useEffect (()=>{
    const todoListItems = JSON.parse(localStorage.getItem("todoItems"));
    setTodoList(todoListItems)
},[])

const updateLocalStorage = () =>{
    localStorage.setItem("todoItems",JSON.stringify(todoList))
}

useEffect(()=>{
    updateLocalStorage();
},[todoList])

// Selected for 
const handleSelectTodo = (event,id) =>{
 let updatedTodoList = todoList.map((task) =>{
    if(task.id === id){
        return{...task,isChecked: event.target.checked}
    }else{
        return {...task,isChecked:task.isChecked ||false}
    }
 })
 setTodoList(updatedTodoList)
}


// It is for Remove selected
const removeSelected = () =>{
 let existingtodoList = [...todoList]
 const newTodoList = existingtodoList.filter((element) =>{
    return element .isChecked === false
 })
 setTodoList(newTodoList);
 setselectAll(false)
}

const selectAllTodo = (event) =>{
    setselectAll(event.target.checked)
    const newTodoList = todoList.map((element) =>{
        return {...element,isChecked:event.target.checked}
    }) 
    setTodoList(newTodoList);
}

// sort the task
const handleSort= (columnName) =>{
   if(columnName === "taskName"){
    alert("hi inside")
    setTodoList(todoList.sort())
   }
}

// Completed task
const completed =(index) =>{
    const updatedList = [...todoList];
    updatedList[index].isCompleted = true;
    setTodoList(updatedList)
    setFilteredList(updatedList)
}
const handleLog = () => {
    
    navigate("/login");
  };
    return (
        <>
        
        <div >
           <div  id="title" className='d-flex justify-content-evenly'>
            <h1 className="text-center">Task Tracker</h1>
            <button onClick ={handleLog} className='btn btn-md btn-primary'>Logout</button>
           </div>
            <br/>
            <div className='container d-flex gap-3'>
               <div class='input-group mb-3'>
                <input type='text'
                className='form-control'
                value={input}
                placeholder='Enter Task'
                onKeyDown={handleKeyEvent}
                onChange={(e)=> setInput(e.target.value)}/>
             </div>
            
             <div>
                <button className='btn btn-md btn-primary' onClick={addTodoTask}>Add</button>
             </div>
             <div>
                <button className='btn btn-md btn-primary' onClick={removeSelected}>Remove Selected</button>
             </div>
            </div>
            <br></br>
            <TaskTable setshowModel ={setshowModel}
            handleSelectTodo={handleSelectTodo}
            todoList ={todoList}
            deleteTask ={deleteTask}
            setTask ={setTask}
            selectAll={selectAll}
            setselectAll={setselectAll}
            currentItems={currentItems}
            selectAllTodo={selectAllTodo}
            handleSort={handleSort}
            completed={completed}
            />
            {/* Conditional Rendering */}
            {showModel ? <EditTask
            task ={task}
            setshowModel={setshowModel}
            updateTask ={updateTask}
            showModel ={showModel}
             /> :null }
            <div className='text-center mt-3'>
                 {[...Array(totalPages)].map((_,index)=>{
                return(
                    <button
                    className={
                   currentPage !== index + 1
                    ? "btn btn-sm m-1 btn-primary"
                    : "btn btn-sm m-1 btn-secondary border border-dark px-3"
                }
                    onClick={() =>setCurrentPage(index+1)}>{index+1}</button>
                      )
                    })
                }
            </div>
            
        </div>
        
        </>
    )
}

export default Tasktracker;
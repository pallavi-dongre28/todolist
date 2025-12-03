import React from 'react'
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoIosCloudDone } from "react-icons/io";

const TaskTable = (props) =>{
    const {deleteTask,setshowModel,setTask,handleSelectTodo,currentItems,selectAll,selectAllTodo,handleSort,completed} = props
    
    return (
        <>
            <div className="container"> 
                <table className="table">
                <thead>
               <tr className=''>
                  <th scope="col"><input type="checkbox" checked={selectAll} onChange={selectAllTodo}/></th>
                  <th scope="col"onClick={() =>handleSort("id")}>Task ID</th>
                   <th scope="col"onClick={()=>handleSort("taskName")}>Task Name</th>
                 <th scope="col" className="">Action</th>
               </tr>
             </thead>
             <tbody>
             {
            currentItems.length > 0 ?
            currentItems.map((task,index) =>{
            return (
            <tr key ={task.id} className='bg-secondary' >
                <td className={task.isCompleted === true ? "bg-secondary" : ""}><input type="checkbox" checked={task.isChecked} onChange={(e)=>handleSelectTodo(e,task.id)}/></td>
                <td className={task.isCompleted === true ? "bg-secondary" : ""}>{task.id}</td>
                <td className={task.isCompleted === true ? "bg-secondary" : ""}>{task.task}</td>
                <td className={task.isCompleted === true ? "bg-secondary" : ""} >
                    <button onClick={() => { setshowModel(true);setTask(task)}}className='btn btn-sm btn-success m-2'><FaEdit /></button>
                    <button onClick={() => deleteTask(task.id)} className='btn btn-sm btn-danger m-2'><MdDelete /></button>
                    <button onClick ={()=> completed(index)} className="btn btn-sm btn-dark m-2">{task.isCompleted ? <IoIosCloudDone/>: "Mark as Completed"}</button>
                </td>
            </tr> 
        )
         }) : null
         }
            </tbody>
           </table>  
            </div>
        </>
    )
}
export default TaskTable;

<IoIosCloudDone/>
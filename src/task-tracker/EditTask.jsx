import React, { useEffect, useState } from 'react'
import { Modal, Button } from "react-bootstrap";

const EditTask = (props) =>{
const [task,settask] = useState(props.task);
const {showModel, setshowModel,updateTask} = props


//changes in edit box
const handleChange = (event)=>{
  settask({...task, task : event.target.value});
}

useEffect(()=>{
  return() =>{
   console.log("Component exist")
  }
},[])
    return(
        <>
     <Modal
      show ={showModel}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      // used for hide or close
      onHide={()=>setshowModel(false)}
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          Update Task
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className='container d-flex gap-3'>
           <div class='input-group mb-3'>
            <input type='text' 
            className='form-control' 
            value={task.task}  // input task to update 
            placeholder='Update Task' 
            // onKeyDown={handleKeyEvent}
            onChange={handleChange}
            />
         </div>
         </div>
         <button onClick={()=>updateTask(task)} className='btn btn-sm btn-primary'>Submit</button>
      </Modal.Body>
    </Modal>
    <Modal.Footer>
      <Button >Close</Button>
    </Modal.Footer>
    </>
    )
}
export default EditTask
import trashIcon from '../assets/delete.svg'

function TaskItem({task, removeTask, toggleComplete}){

    return(
        
        <li>
            <input type="checkbox" onClick={()=> toggleComplete(task.id)} name="checkbox" id="checkbox" onChange={ (e) => setText(e.target.value)} />


            <div className='text_content'>
                <span className='task_text'  style={{textDecoration:task.completed ? 'line-through' : 'none'}}>{task.text}</span>
                <span className='date_created'>{task.created}</span>
            </div>
            
            
         <button onClick={() => removeTask(task.id)} className="delete"><img src={trashIcon} alt="" /></button>
            
                    
            
        </li>
    )
}


export default TaskItem
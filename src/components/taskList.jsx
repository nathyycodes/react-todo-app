import TaskItem from "./taskItem"


function TaskList({tasks, removeTask, toggleComplete}){


    return (
        <ul className="tasks">

            {tasks.map(task => (
                <TaskItem key={task.id} task={task}  removeTask = {removeTask} toggleComplete ={toggleComplete}/>

            ))}
        </ul>
    )
}


export default TaskList
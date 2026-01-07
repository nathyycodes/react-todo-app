import { useState } from "react";
import "./App.css";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/taskList";


function App() {

  const [tasks, setTasks] = useState([])

  function AddTask(text){
    const newTask = {
      id : Date.now(),
      text : text,
      created : new Date().toLocaleString(),
      completed: false}

    setTasks([...tasks, newTask])
  } 

  function deleteTask(taskid){
    setTasks(tasks.filter(task => task.id != taskid))

  }

  function toggleComplete(taskid){
    setTasks(prevTasks => prevTasks.map(task => task.id === taskid ? {...task, completed: !task.completed} : task ))
  }

  return (
    <div className="wrapper">
      <h1>TODO LIST </h1>
      <TaskInput NewTask = {AddTask} />
      <TaskList tasks = {tasks} removeTask = {deleteTask} toggleComplete = {toggleComplete}/>
    </div> 
  );
}

export default App;

import { useState } from "react";

function TaskInput({ NewTask }) {
  const [text, setText] = useState("");

  function addTask() {
    if (text.trim() === "") {
      return;
    }

    NewTask(text);
    setText("");
  }

  return (
    <div className="Taskinput">
      <input id="text" value={text} type="text" onChange={ (e) => setText(e.target.value)} />
      <button className=" add_button" onClick={addTask}>
        Add Task
      </button>
    </div>
  );
}

export default TaskInput;

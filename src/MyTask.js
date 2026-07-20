import React, { useState } from "react";
export default function MyTask({isOn,search}) {
     const [addShow,setAddShow] = useState(false);
    const [msg,setMsg] = useState("");
    const [editDesc,setEditDesc] = useState("");
    const [editID,setEditID] = useState(null);
    const [editTime,setEditTime] = useState("");
    const [newDesc, setNewDesc] = useState("");
    const [newTime, setNewTime] = useState("");
    const [newPriority, setNewPriority] = useState("Low");
    const [taskArray, setTaskArray] = useState([
  {
    sno: "1",
    desc: "Wake Up early in the morning",
    time: "8.30 to 9",
    checked: false,
    completed: false,
    priority:"Low",
  },
  {
    sno: "2",
    desc: "Do Routine Work",
    time: "9 to 9:30",
    checked: false,
     completed: false,
     priority:"High"
  },
]);
const handleCheck = (sno) => {
  setTaskArray(
    taskArray.map((task) =>
      task.sno === sno
        ? { ...task, checked: !task.checked }
        : task
    )
  );
};
const deleteTasks = () => {
  setTaskArray(
    taskArray.filter((task) => !task.checked)
  );
};

const completeTask=(sno)=>{
setTaskArray(
    taskArray.map((task) =>
      task.sno === sno
        ? { ...task, completed: !task.completed }
        : task
    )
  );
   setMsg("Task Is Completed!!");
  setTimeout(() => {
  setMsg("");
}, 2000);
  }
  
  const editTask = (sno) => {
  const task = taskArray.find((task) => task.sno === sno);

  setEditID(sno);
  setEditDesc(task.desc);
 setEditTime(task.time);
};
const updateTask = () => {
  setTaskArray(
    taskArray.map((task) =>
      task.sno === editID
        ? {
            ...task,
            desc: editDesc,
            time: editTime,
          }
        : task
    )
  );

  setEditID(null);
  setEditDesc("");
  setEditTime("");
};
const addTask = () => {

 const newTask = {
   sno: String(taskArray.length + 1),
   desc: newDesc,
   time: newTime,
   priority: newPriority,
   checked:false,
   completed:false
 };

 setTaskArray([...taskArray,newTask]);

 setNewDesc("");
 setNewTime("");
 setNewPriority("Low");
 setAddShow(false);
};
const totalTask = taskArray.length;
const completedTask = taskArray.filter((task) => task.completed).length 
const remTask = (totalTask-completedTask);
const PriorityTask={
    High: "1",
    Medium:"2",
    Low:"3"
}

  return (
    <>
    {msg && (
      <div className="alert alert-success">
        {msg}
      </div>
    )}
   <button
 className="btn btn-success mb-2"
 onClick={()=>setAddShow(!addShow)}
>
 {addShow ? "Close" : "Add New Task"}
</button>
{addShow && (
 <div>
   <input
    className="form-control mb-2"
    placeholder="Task description"
    value={newDesc}
    onChange={(e)=>setNewDesc(e.target.value)}
   />

   <input
    className="form-control mb-2"
    placeholder="Time"
    value={newTime}
    onChange={(e)=>setNewTime(e.target.value)}
   />

   <select
    className="form-control mb-2"
    value={newPriority}
    onChange={(e)=>setNewPriority(e.target.value)}
   >
    <option>High</option>
    <option>Medium</option>
    <option>Low</option>
   </select>

   <button
    className="btn btn-primary"
    onClick={addTask}
   >
    Save Task
   </button>
 </div>
)}
            
  <div style={{ marginTop: "10px", color: isOn ? "white" : "black", }}>
  {
   [...taskArray]
    .sort(
      (a, b) =>
        PriorityTask[a.priority] - PriorityTask[b.priority]
    )
    .filter((task) =>
      task.desc.toLowerCase().includes((search || "").toLowerCase())
    )
  .map((task) => (
    <div
      key={task.sno}
      className="d-flex justify-content-between align-items-center mb-3"
    >
      <div
        style={{
            textDecoration: task.completed ? "line-through" : "none",
            opacity: task.completed ? 0.6 : 1,
        }}
        >
        <h4>Task {task.sno}</h4>
       {editID === task.sno ? (
  <>
    <input
      value={editDesc}
      onChange={(e) => setEditDesc(e.target.value)}
    />

    <input
      value={editTime}
      onChange={(e) => setEditTime(e.target.value)}
    />

    <button
      className="btn btn-primary btn-sm"
      onClick={updateTask}
    >
      Save
    </button>
  </>
) : (
  <>
    <p>Desc: {task.desc}</p>
    <p>Time: {task.time}</p>
    <span style={{
        color:
        task.priority === "High"
            ? "red"
            : task.priority === "Low"
            ? "orange"
            : "green",
    }}
    >{task.priority}
    </span>
    </>
    )}
      </div>

      <div className="d-flex align-items-center gap-2">
        <input
            type="checkbox"
            checked={task.checked}
            onChange={() => handleCheck(task.sno)}
        />

        <button className="btn btn-danger btn-sm" onClick={deleteTasks}>
            <i className="fa fa-trash-o"></i>
        </button>

        <button className="btn btn-success btn-sm" onClick={() => completeTask(task.sno)}>
            <i className="fa fa-check"></i>
        </button>
        <button className="btn btn-warning btn-sm" onClick={() => editTask(task.sno)}>
            <i className="fa fa-pencil"></i>
        </button>
        </div>
        
    </div>
    
  ))}
    <div>Total Task = {totalTask} Completed Task ={completedTask} Remaining Task = {remTask}</div>
    </div>
    </>
  )
}

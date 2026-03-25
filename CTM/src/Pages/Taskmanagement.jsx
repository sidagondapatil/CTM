import React, { useState } from "react";

export default function Taskmanagement(){
    const[tasks,setTasks]=useState([]);
    const [title,setTitle] = useState("");

    const addTask=()=>{
        setTasks([...tasks, {id:Date.now(),title,completed:false}]);
        setTitle("");
    };

    const toggleTask=(id)=>{
        (tasks.map(t=>t.id===id?{...t,completed:!t.comleted}:t));
    };
    
    const deleteTask=(id)=>{
        setTasks(tasks.filter(t=>t.id!==id));
    };

    return(
        <div className="p-6">
            <h1 className="text-xl font-bold">Task Management</h1>

            <div className="flex gap-2 my-4">
                <input 
                className="border p-2 flex-1"value={title}
                onChange={(e)=>
                    setTitle(e.target.value)
                }
                placeholder="New Task"/>

                <button onClick={addTask}
                className="bg-green-500 text-white px-4">Add</button>
            </div>

            {tasks.map((task)=>(
                <div key={task.id}
                className="flex justify-between border p-2 mb-2">

                    <span 
                    className={task.completed? "line-through":""}>
                        {task.title}
                    </span>
                    <div className="flex gap-2">
                        <button onClick={()=>
                            toggleTask(task.id)
                        }>save</button>
                        <button onClick={()=>{
                            deleteTask(task.id)
                        }}>remove</button>
                    </div>
                </div>
            ))}
        </div>
    );
}
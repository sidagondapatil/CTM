import TasKcard from "../Components/Taskcard";

export default function Dashboard(){
    const tasksAssigned = [{id:2,title:"Task 2"}];

    return(
        <div className="p-6">
            <h1 className="text-2xl font-bold">Dashboard</h1>

            <h2 className=" mt4 font-semibold">Assigned Tasks</h2>
            {tasksAssigned.map((task)=>(
            <TasKcard key={task.id}
            task={task}/>))}

            <h2 className="mt-4 font-semibold">Created Tasks</h2>
            {tasksCreated.map((task)=>(
                <TasKcard key={task.id}
                task={task}/>
            ))}
        </div>
    );
}
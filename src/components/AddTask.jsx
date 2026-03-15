import React, { useContext, useState } from 'react'
import { MyAllTaskContext } from '../Context/AllTaskContext';

const AddTask = () => {
    //using global data by useContext
    const { allTask, setAllTaskFunction, count, setCountFunction } = useContext(MyAllTaskContext);

    const [taskName, setTaskName] = useState("");
    const [taskDetail, setTaskDetail] = useState("");

    const task = { id: count, name: taskName, detail: taskDetail, status: false }

    function addtask(event) {
        //preventing reload 
        event.preventDefault();

        //maintaining id for tasks
        setCountFunction(count + 1);

        //adding task
        const newAllTask = [...allTask];
        newAllTask.push(task)
        setAllTaskFunction(newAllTask)

        //to again clean the input
        setTaskName("");
        setTaskDetail("");
    }

    return (
        <div>
            <form onSubmit={(event) => { addtask(event) }}
                className="bg-white p-6 rounded-xl w-full max-w-md mx-auto flex flex-col gap-4 shadow-md">

                <input
                    type="text"
                    placeholder='Enter task'
                    value={taskName}
                    onChange={(e) => {
                        setTaskName(e.target.value)
                    }}
                    className="border border-gray-300 rounded-lg px-4 py-2 text-lg focus:ring-2 focus:ring-blue-500"
                />

                <input type="text"
                    placeholder='Enter task Details'
                    value={taskDetail}
                    onChange={(e) => {
                        setTaskDetail(e.target.value)
                    }}
                    className="border border-gray-300 rounded-lg px-4 py-2 text-lg focus:ring-2 focus:ring-blue-500"
                />


                <button
                    type='submit'
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
                >Add task/Submit</button>
            </form>


        </div>
    )
}

export default AddTask

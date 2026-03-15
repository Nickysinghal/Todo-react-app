import React, { useContext, useState } from 'react'
import { MyAllTaskContext } from '../Context/AllTaskContext';
import { Link } from 'react-router-dom';
const AllTask = () => {

    const { allTask, setAllTaskFunction } = useContext(MyAllTaskContext);

    //to keep status button text acc to current status
    const [buttonText, setButtonText] = useState('mark as completed');

    function changeStatus(id) {
        allTask.map((task) => {
            if (task.id == id) {

                if (task.status) {
                    task.status = false;
                } else {
                    task.status = true;
                }

                setButtonText((task.status) ? "mark as incompleted" : "mark as completed");
            }
        })

    }

    const deleteElemnet = (id) => {
        const newAll = allTask.filter(task => task.id != id)
        setAllTaskFunction(newAll)
    }

    return (
        <>
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-100 text-left">
                        <th className="text-sm font-semibold text-gray-600 uppercase tracking-wide px-4 py-3 rounded-tl-xl">Task Name</th>
                        <th className="text-sm font-semibold text-gray-600 uppercase tracking-wide px-4 py-3">Detail</th>
                        <th className="text-sm font-semibold text-gray-600 uppercase tracking-wide px-4 py-3 rounded-tr-xl">Status</th>
                        <th className="text-sm font-semibold text-gray-600 uppercase tracking-wide px-4 py-3">Change Status</th>
                        <th className="text-sm font-semibold text-gray-600 uppercase tracking-wide px-4 py-3">Delete</th>
                        <th className="text-sm font-semibold text-gray-600 uppercase tracking-wide px-4 py-3 rounded-tr-xl">Update</th>
                    </tr>
                </thead>

                <tbody>
                    {allTask.map((elem) => {
                        return (
                            <tr key={elem.id} className="border-b border-gray-200 hover:bg-gray-50">
                                <td className="text-sm font-semibold text-gray-800 px-4 py-3">{elem.name}</td>
                                <td className="text-sm text-gray-500 px-4 py-3">{elem.detail}</td>
                                <td className="px-4 py-3">
                                    <span className={
                                        `text-xs font-medium uppercase tracking-wide px-3 py-1 rounded-full 
                                        ${elem.status ? "text-green-600 bg-green-50" : "text-red-500 bg-red-50"}`
                                    }>
                                        {elem.status ? "Completed" : "Incomplete"}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <button
                                        onClick={() => { changeStatus(elem.id) }}
                                        className="text-xs font-medium text-blue-500 uppercase tracking-wide bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-full transition-colors"
                                    >
                                        {buttonText}
                                    </button>
                                </td>
                                <td className="px-4 py-3">
                                    <button
                                        onClick={() => { deleteElemnet(elem.id) }}
                                        className="text-xs font-medium text-red-500 uppercase tracking-wide bg-red-50 hover:bg-red-100 px-3 py-1 rounded-full transition-colors">
                                        Delete
                                    </button>
                                </td>
                                <td className="px-4 py-3">

                                    {/* routing to update page */}
                                    <button
                                        className="text-xs font-medium text-green-600 uppercase tracking-wide bg-green-100 hover:bg-green-200 px-3 py-1 rounded-full transition-colors"
                                    >

                                        <Link to={`/update/${elem.id}`}>Update</Link>
                                    </button>
                                </td>

                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </>
    )
}

export default AllTask

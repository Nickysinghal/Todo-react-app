import React, { useContext } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { MyAllTaskContext } from '../Context/AllTaskContext';
import { useState } from 'react';

const Update = () => {

  const navigate = useNavigate();
  const { allTask, setAllTaskFunction } = useContext(MyAllTaskContext);

  //prevent reload on submit
  function submitHandler(e) {
    e.preventDefault();
  }

  //extracting id from dynamic url
  const param = useParams();
  const taskid = param.id;

  //extract task from allTask according to id
  const t = allTask.find(obj => obj.id == taskid)

  //useState for two-way binding
  const [tname, setName] = useState(t.name);
  const [tdetail, setDetail] = useState(t.detail);

  function updateTask() {
    t.name = tname;
    t.detail = tdetail;

    const updatedAllTask = allTask.map((task) => {
      return task.id == taskid ? t : task;
    })

    setAllTaskFunction(updatedAllTask);
    navigate("/");

  }
  return (
    <div>
      <form
        onSubmit={(e) => { submitHandler(e) }}
        className="bg-white p-6 rounded-xl w-full max-w-md mx-auto flex flex-col gap-4 shadow-md">

        <input
          type="text"
          placeholder='Enter task'
          value={tname}
          onChange={(e) => {
            setName(e.target.value)
          }}
          className="border border-gray-300 rounded-lg px-4 py-2 text-lg focus:ring-2 focus:ring-blue-500"
        />

        <input type="text"
          placeholder='Enter task Details'
          value={tdetail}
          onChange={(e) => {
            setDetail(e.target.value)
          }}
          className="border border-gray-300 rounded-lg px-4 py-2 text-lg focus:ring-2 focus:ring-blue-500"
        />

        <button
          type='submit'
          onClick={updateTask}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
        >Update</button>
      </form>

    </div>
  )
}

export default Update

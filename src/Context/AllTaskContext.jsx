import React, { createContext, useState } from 'react'

export const MyAllTaskContext = createContext();

const AllTaskContext = (props) => {
    const [allTask, setAllTask] = useState([])
    const [count, setCount] = useState(0)  

    //because we cann't pass property-setAllTask, setCount in provider value
    const setAllTaskFunction = (allTask)=>{
        setAllTask(allTask)
    } 

    const setCountFunction =(count)=>{
        setCount(count)
    }
   
    return (
        
        <div>
            <MyAllTaskContext.Provider value={{allTask,setAllTaskFunction,count,setCountFunction}}>
                {props.children}
            </MyAllTaskContext.Provider>

        </div>
    )
}

export default AllTaskContext

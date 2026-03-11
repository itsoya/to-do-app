import React, { useState } from 'react'

function ToDoList() {
    const [tasks, setTasks] = useState(["Eat breakfast", "Go to the gym", "Finish React project"]);
    const [newTask, setNewTask] = useState('');

    function handleAddTask(event) {
        event.preventDefault();
        if (newTask.trim() !== '') {
            setTasks(t => [...t, newTask]);
            setNewTask('');
        }
    }

    function handleDeleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    return (
        <div className='to-do-list'>
            <h1>To Do List</h1>
            <div className='input-section'>
                <input
                    type='text'
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder='Add a new task'
                />
                <button className='add-button' onClick={handleAddTask}>Add Task</button>
            </div>
            <ol className='task-list'>
                {tasks.map((task, index) => (
                    <li key={index} className='task-item'>
                        <span>{task}</span>
                        <button className='move-button' onClick={() => moveTaskUp(index)}>Up</button>
                        <button className='move-button' onClick={() => moveTaskDown(index)}>Down</button>
                        <button className='delete-button' onClick={() => handleDeleteTask(index)}>Delete</button>
                    </li>

                ))}
            </ol>
        </div>
    )
}
export default ToDoList

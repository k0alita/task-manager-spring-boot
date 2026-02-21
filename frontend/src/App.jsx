import { useState, useEffect } from 'react';

function App() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [newPriority, setNewPriority] = useState('MEDIA'); // Por defecto Media

    useEffect(() => {
        fetch('http://localhost:8080/api/tasks')
            .then(res => res.json())
            .then(data => setTasks(data));
    }, []);

    const addTask = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        fetch('http://localhost:8080/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: newTask,
                completed: false,
                priority: newPriority // Enviamos la prioridad al backend
            })
        })
            .then(res => res.json())
            .then(task => {
                setTasks([...tasks, task]);
                setNewTask('');
                setNewPriority('MEDIA'); // Resetear al añadir
            })
            .catch(error => console.error("Error:", error));
    };

    const toggleTask = (id) => {
        fetch(`http://localhost:8080/api/tasks/${id}/toggle`, { method: 'PATCH' })
            .then(res => res.json())
            .then(updatedTask => {
                setTasks(tasks.map(t => t.id === id ? updatedTask : t));
            });
    };

    const deleteTask = (id) => {
        fetch(`http://localhost:8080/api/tasks/${id}`, { method: 'DELETE' })
            .then(() => {
                setTasks(tasks.filter(t => t.id !== id));
            });
    };

    // Función para devolver las clases de Tailwind según la prioridad
    const getPriorityColor = (priority) => {
        switch(priority) {
            case 'ALTA': return 'bg-red-100 text-red-700 border-red-200';
            case 'MEDIA': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'BAJA': return 'bg-green-100 text-green-700 border-green-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Mis Tareas 📝</h1>

                <form onSubmit={addTask} className="flex flex-col sm:flex-row gap-3 mb-6">
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="¿Qué tienes que hacer?"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                        value={newPriority}
                        onChange={(e) => setNewPriority(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                        <option value="BAJA">Baja</option>
                        <option value="MEDIA">Media</option>
                        <option value="ALTA">Alta</option>
                    </select>
                    <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow-sm">
                        Añadir
                    </button>
                </form>

                <ul className="space-y-3">
                    {tasks.map(task => (
                        <li key={task.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-4 flex-1">
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                    className="w-5 h-5 cursor-pointer accent-blue-600 rounded"
                                />

                                <span className={`flex-1 text-lg ${task.completed ? 'line-through text-gray-400' : 'text-gray-700 font-medium'}`}>
                  {task.title}
                </span>

                                {/* Badge de prioridad visual */}
                                {!task.completed && (
                                    <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold tracking-wide ${getPriorityColor(task.priority)}`}>
                    {task.priority || 'MEDIA'}
                  </span>
                                )}
                            </div>

                            <button
                                onClick={() => deleteTask(task.id)}
                                className="ml-4 text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition"
                                title="Eliminar tarea"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </li>
                    ))}
                    {tasks.length === 0 && (
                        <div className="text-center py-8">
                            <p className="text-gray-500 text-lg">No hay tareas pendientes.</p>
                            <p className="text-gray-400 text-sm mt-1">¡Añade una arriba para empezar!</p>
                        </div>
                    )}
                </ul>
            </div>
        </div>
    );
}

export default App;

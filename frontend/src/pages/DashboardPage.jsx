import { useState, useEffect } from 'react';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskColumn from '../components/TaskColumn';

const STATUSES = ['pending', 'inprogress', 'done'];

const DashboardPage = () => {
  const [tasks, setTasks]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  // ── Fetch all tasks on mount ──────────────────────────
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const { data } = await API.get('/tasks');
        setTasks(data);
      } catch (err) {
        setError('Failed to load tasks. Please refresh.');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // ── CRUD handlers ─────────────────────────────────────

  const handleTaskCreated = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleTaskUpdated = (updatedTask) => {
    setTasks((prev) =>
      prev.map((t) => (t._id === updatedTask._id ? updatedTask : t))
    );
  };

  const handleTaskDeleted = (deletedId) => {
    setTasks((prev) => prev.filter((t) => t._id !== deletedId));
  };

  // ── Render ────────────────────────────────────────────

  if (loading) return (
    <>
      <Navbar />
      <div className="spinner" />
    </>
  );

  if (error) return (
    <>
      <Navbar />
      <div className="dashboard">
        <div className="alert alert-error">{error}</div>
      </div>
    </>
  );

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="dashboard-header">
          <h1>My Tasks</h1>
          <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
            {tasks.length} task{tasks.length !== 1 ? 's' : ''} total
          </p>
        </div>

        <TaskForm onTaskCreated={handleTaskCreated} />

        <div className="task-columns">
          {STATUSES.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={tasks.filter((t) => t.status === status)}
              onUpdate={handleTaskUpdated}
              onDelete={handleTaskDeleted}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
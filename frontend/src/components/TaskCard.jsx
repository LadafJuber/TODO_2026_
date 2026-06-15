import { useState } from 'react';
import API from '../api/axios';

const STATUS_OPTIONS = [
  { value: 'pending',    label: '⏳ Pending'     },
  { value: 'inprogress', label: '🔄 In Progress' },
  { value: 'done',       label: '✅ Done'         },
];

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setUpdating(true);
    try {
      const { data } = await API.put(`/tasks/${task._id}`, {
        status: newStatus,
      });
      onUpdate(data);    // tell parent: here's the updated task
    } catch (err) {
      console.error('Failed to update task:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;

    setDeleting(true);
    try {
      await API.delete(`/tasks/${task._id}`);
      onDelete(task._id);   // tell parent: remove this task by ID
    } catch (err) {
      console.error('Failed to delete task:', err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className={`task-card ${task.status}`}>
      <h4>{task.title}</h4>

      {task.description && <p>{task.description}</p>}

      <div className="task-card-footer">
        <select
          value={task.status}
          onChange={handleStatusChange}
          disabled={updating}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <button
          className="btn btn-danger"
          onClick={handleDelete}
          disabled={deleting}
        >
          {deleting ? '...' : 'Delete'}
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
import { useState } from 'react';
import API from '../api/axios';

const TaskForm = ({ onTaskCreated }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const { title, description, status } = formData;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      return setError('Task title is required');
    }

    setLoading(true);
    try {
      const { data } = await API.post('/tasks', {
        title: title.trim(),
        description: description.trim(),
        status,
      });

      onTaskCreated(data);  // tell parent about the new task

      // Reset form
      setFormData({ title: '', description: '', status: 'pending' });

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-form-card">
      <h3>➕ Add New Task</h3>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="task-form-row">
          <input
            type="text"
            name="title"
            value={title}
            onChange={handleChange}
            placeholder="Task title *"
            maxLength={100}
          />
          <input
            type="text"
            name="description"
            value={description}
            onChange={handleChange}
            placeholder="Description (optional)"
            maxLength={500}
          />
          <select name="status" value={status} onChange={handleChange}>
            <option value="pending">Pending</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ minWidth: '120px' }}
          >
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
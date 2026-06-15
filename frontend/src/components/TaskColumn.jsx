import TaskCard from './TaskCard';

const COLUMN_CONFIG = {
  pending:    { label: 'Pending',     emoji: '⏳', className: 'status-pending'    },
  inprogress: { label: 'In Progress', emoji: '🔄', className: 'status-inprogress' },
  done:       { label: 'Done',        emoji: '✅', className: 'status-done'        },
};

const TaskColumn = ({ status, tasks, onUpdate, onDelete }) => {
  const config = COLUMN_CONFIG[status];

  return (
    <div className="task-column">
      <div className={`column-header ${config.className}`}>
        <span>{config.emoji} {config.label}</span>
        <span className="count">{tasks.length}</span>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          No {config.label.toLowerCase()} tasks
        </div>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};

export default TaskColumn;
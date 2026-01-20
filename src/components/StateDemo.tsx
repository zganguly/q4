import { useAppState } from '../context/AppState.context';
import './StateDemo.css';

function StateDemo() {
  const { state, dispatch } = useAppState();

  return (
    <div className="state-demo">
      <h3>Current App State</h3>
      <div className="state-section">
        <h4>User Session:</h4>
        {state.user ? (
          <div className="user-details">
            <p><strong>Name:</strong> {state.user.name}</p>
            <p><strong>Email:</strong> {state.user.email}</p>
            <p><strong>ID:</strong> {state.user.id}</p>
          </div>
        ) : (
          <p className="no-user">No user logged in</p>
        )}
      </div>

      <div className="state-section">
        <h4>Theme:</h4>
        <p>Current theme: <strong>{state.theme}</strong></p>
      </div>

      <div className="state-section">
        <h4>Notifications:</h4>
        <p>Total notifications: <strong>{state.notifications.length}</strong></p>
        {state.notifications.length > 0 && (
          <ul className="notifications-list">
            {state.notifications.map((notification) => (
              <li key={notification.id} className={`notification-item ${notification.type}`}>
                <span>{notification.message}</span>
                <span className="notification-time">
                  {new Date(notification.timestamp).toLocaleTimeString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="state-section">
        <h4>Actions:</h4>
        <div className="demo-actions">
          <button
            onClick={() => {
              dispatch({
                type: 'ADD_NOTIFICATION',
                payload: {
                  message: 'Demo notification from StateDemo component!',
                  type: 'info',
                },
              });
            }}
            className="demo-button"
          >
            Add Demo Notification
          </button>
        </div>
      </div>
    </div>
  );
}

export default StateDemo;

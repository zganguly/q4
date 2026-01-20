import { useState } from 'react';
import { useAppState } from '../context/AppState.context';
import './AppHeader.css';

function AppHeader() {
  const { state, dispatch } = useAppState();
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [loginName, setLoginName] = useState('');
  const [loginEmail, setLoginEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginName.trim() && loginEmail.trim()) {
      dispatch({
        type: 'LOGIN',
        payload: {
          id: Date.now().toString(),
          name: loginName,
          email: loginEmail,
        },
      });
      setLoginName('');
      setLoginEmail('');
      setShowLoginForm(false);
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          message: `Welcome, ${loginName}!`,
          type: 'success',
        },
      });
    }
  };

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        message: 'You have been logged out',
        type: 'info',
      },
    });
  };

  const toggleTheme = () => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    dispatch({ type: 'SET_THEME', payload: newTheme });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        message: `Theme changed to ${newTheme}`,
        type: 'info',
      },
    });
  };

  const removeNotification = (id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  };

  const clearAllNotifications = () => {
    dispatch({ type: 'CLEAR_NOTIFICATIONS' });
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="header-title">Check Login & Set-Local Storage</h1>
        
        <div className="header-actions">
          {state.user ? (
            <div className="user-info">
              <span className="user-name">Hello, {state.user.name}</span>
              <button onClick={handleLogout} className="header-button logout-button">
                Logout
              </button>
            </div>
          ) : (
            <div className="login-section">
              {!showLoginForm ? (
                <button
                  onClick={() => setShowLoginForm(true)}
                  className="header-button login-button"
                >
                  Login
                </button>
              ) : (
                <form onSubmit={handleLogin} className="login-form">
                  <input
                    type="text"
                    placeholder="Name"
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    className="login-input"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="login-input"
                    required
                  />
                  <button type="submit" className="header-button submit-button">
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLoginForm(false)}
                    className="header-button cancel-button"
                  >
                    Cancel
                  </button>
                </form>
              )}
            </div>
          )}

          <button onClick={toggleTheme} className="header-button theme-button">
            {state.theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>

          <div className="notifications-section">
            <button
              onClick={() => {
                dispatch({
                  type: 'ADD_NOTIFICATION',
                  payload: {
                    message: 'This is a test notification!',
                    type: 'success',
                  },
                });
              }}
              className="header-button test-notification-button"
            >
              🔔 Test Notification
            </button>
            {state.notifications.length > 0 && (
              <button
                onClick={clearAllNotifications}
                className="header-button clear-button"
              >
                Clear All ({state.notifications.length})
              </button>
            )}
          </div>
        </div>
      </div>

      {state.notifications.length > 0 && (
        <div className="notifications-container">
          {state.notifications.map((notification) => (
            <div
              key={notification.id}
              className={`notification notification-${notification.type}`}
            >
              <span className="notification-message">{notification.message}</span>
              <button
                onClick={() => removeNotification(notification.id)}
                className="notification-close"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}

export default AppHeader;

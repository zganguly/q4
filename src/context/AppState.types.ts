type Theme = 'light' | 'dark';

type User = {
  id: string;
  name: string;
  email: string;
} | null;

type Notification = {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  timestamp: number;
};

type AppState = {
  user: User;
  theme: Theme;
  notifications: Notification[];
};

type LoginAction = {
  type: 'LOGIN';
  payload: {
    id: string;
    name: string;
    email: string;
  };
};

type LogoutAction = {
  type: 'LOGOUT';
};

type SetThemeAction = {
  type: 'SET_THEME';
  payload: Theme;
};

type AddNotificationAction = {
  type: 'ADD_NOTIFICATION';
  payload: {
    message: string;
    type: 'success' | 'error' | 'info' | 'warning';
  };
};

type RemoveNotificationAction = {
  type: 'REMOVE_NOTIFICATION';
  payload: string;
};

type ClearNotificationsAction = {
  type: 'CLEAR_NOTIFICATIONS';
};

type AppAction =
  | LoginAction
  | LogoutAction
  | SetThemeAction
  | AddNotificationAction
  | RemoveNotificationAction
  | ClearNotificationsAction;

export type { AppState, AppAction, Theme, User, Notification };

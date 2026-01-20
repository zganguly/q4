import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { appReducer, initialState } from './AppState.reducer';
import type { AppState, AppAction } from './AppState.types';

type AppContextType = {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'appState';

function loadStateFromStorage(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...initialState,
        ...parsed,
        notifications: [],
      };
    }
  } catch (error) {
    console.error('Failed to load state from localStorage:', error);
  }
  return initialState;
}

function saveStateToStorage(state: AppState): void {
  try {
    const stateToSave = {
      user: state.user,
      theme: state.theme,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  } catch (error) {
    console.error('Failed to save state to localStorage:', error);
  }
}

type AppStateProviderProps = {
  children: ReactNode;
};

function AppStateProvider({ children }: AppStateProviderProps) {
  const [state, dispatch] = useReducer(appReducer, loadStateFromStorage());

  useEffect(() => {
    saveStateToStorage(state);
  }, [state.user, state.theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

function useAppState() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}

export { AppStateProvider, useAppState };

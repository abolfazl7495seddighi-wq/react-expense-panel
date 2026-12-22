import { createContext, useContext, useEffect, useReducer } from "react";

const STORAGE_KEY = "expenseTrackerData";

const TransactionContext = createContext(null);

const initialState = {
  transactions: [],
};

function initState(defaultState) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return { transactions: parsed };
    }
    if (parsed && Array.isArray(parsed.transactions)) {
      return { transactions: parsed.transactions };
    }
    return defaultState;
  } catch {
    return defaultState;
  }
}

function transactionReducer(state, action) {
  switch (action.type) {
    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((item) => item.id !== action.payload),
      };

    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item,
        ),
      };

    default:
      return state;
  }
}

export function TransactionProvider({ children }) {
  const [state, dispatch] = useReducer(transactionReducer, initialState, initState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.transactions));
    } catch {
      // خطای ذخیره در localStorage نادیده گرفته می‌شود
    }
  }, [state.transactions]);

  return (
    <TransactionContext.Provider value={{ state, dispatch }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error("useTransactions must be used inside a TransactionProvider");
  }
  return context;
}

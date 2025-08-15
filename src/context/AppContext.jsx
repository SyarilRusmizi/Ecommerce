import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

// Initial state
const initialState = {
  cart: [],
  user: null,
  isDarkMode: false,
  isCartOpen: false,
  isAuthModalOpen: false,
  isCheckoutPage: false,
  isOrderComplete: false,
  authMode: 'login', // 'login' or 'signup'
   isOrderHistoryPage: false,
  orderHistory: [
    // Sample order data
    {
      id: 'ORD-2024-001',
      date: '2024-01-15T10:30:00Z',
      status: 'delivered',
      statusDate: '2024-01-18T14:20:00Z',
      total: 1299.99,
      items: [
        { id: 1, name: 'iPhone 15 Pro', price: 999, quantity: 1, image: '📱' },
        { id: 4, name: 'AirPods Pro', price: 249, quantity: 1, image: '🎧' }
      ],
      shipping: {
        firstName: 'John',
        lastName: 'Doe',
        address: '123 Main St',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105'
      },
      tracking: {
        number: 'TRK123456789',
        carrier: 'FedEx',
        estimatedDelivery: '2024-01-18'
      }
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-20T15:45:00Z',
      status: 'shipped',
      statusDate: '2024-01-21T09:15:00Z',
      total: 1599.99,
      items: [
        { id: 2, name: 'MacBook Air M3', price: 1299, quantity: 1, image: '💻' },
        { id: 6, name: 'Magic Mouse', price: 79, quantity: 1, image: '🖱️' }
      ],
      shipping: {
        firstName: 'John',
        lastName: 'Doe',
        address: '123 Main St',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105'
      },
      tracking: {
        number: 'TRK987654321',
        carrier: 'UPS',
        estimatedDelivery: '2024-01-24'
      }
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-22T11:20:00Z',
      status: 'processing',
      statusDate: '2024-01-22T11:20:00Z',
      total: 899.99,
      items: [
        { id: 3, name: 'iPad Pro 12.9"', price: 899, quantity: 1, image: '📱' }
      ],
      shipping: {
        firstName: 'John',
        lastName: 'Doe',
        address: '123 Main St',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105'
      },
      tracking: null
    }
  ]
};

// Reducer function
function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(0, item.quantity + action.payload.change) }
            : item
        ).filter(item => item.quantity > 0),
      };

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'SET_USER':
      return { ...state, user: action.payload };

    case 'LOGOUT':
      return { ...state, user: null };

    case 'TOGGLE_THEME':
      return { ...state, isDarkMode: !state.isDarkMode };

    case 'TOGGLE_CART':
      return { ...state, isCartOpen: !state.isCartOpen };

    case 'TOGGLE_AUTH_MODAL':
      return { 
        ...state, 
        isAuthModalOpen: !state.isAuthModalOpen,
        authMode: action.payload || state.authMode 
      };

    case 'SET_CHECKOUT_PAGE':
        return { ...state, isCheckoutPage: action.payload };

    case 'SET_ORDER_COMPLETE':
        return { 
        ...state, 
        isOrderComplete: action.payload,
        cart: action.payload ? [] : state.cart // Clear cart when order is complete
    };
    case 'SET_ORDER_HISTORY_PAGE':
  return { ...state, isOrderHistoryPage: action.payload };

case 'ADD_ORDER':
  return { 
    ...state, 
    orderHistory: [...state.orderHistory, action.payload] 
  };

case 'UPDATE_ORDER_STATUS':
  return {
    ...state,
    orderHistory: state.orderHistory.map(order =>
      order.id === action.payload.orderId
        ? { ...order, status: action.payload.status, statusDate: new Date().toISOString() }
        : order
    )
  };

case 'REORDER':
  // Add all items from the order back to cart
  const orderToReorder = state.orderHistory.find(order => order.id === action.payload);
  if (orderToReorder) {
    const newCart = [...state.cart];
    orderToReorder.items.forEach(item => {
      const existingItem = newCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        newCart.push({ ...item });
      }
    });
    return { ...state, cart: newCart };
  }
  return state;

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      dispatch({ type: 'TOGGLE_THEME' });
    }
  }, []);

  // Apply theme to document
  useEffect(() => {
    if (state.isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [state.isDarkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
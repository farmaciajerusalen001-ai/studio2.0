
"use client";

import React, { createContext, useContext, useReducer, ReactNode, Dispatch, useEffect } from "react";
import type { Product, Pharmacy, Laboratory } from "./types";
import { pharmacies as initialPharmacies, laboratories as initialLaboratories } from "./data";

interface AppState {
  products: Product[];
  pharmacies: Pharmacy[];
  laboratories: Laboratory[];
  isDataLoaded: boolean;
}

type Action =
  | { type: "ADD_PRODUCTS"; payload: Product[] }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: string }
  | { type: "SET_DATA_LOADED"; payload: boolean }
  | { type: "CLEAR_PRODUCTS" };

const initialState: AppState = {
  products: [],
  pharmacies: initialPharmacies,
  laboratories: initialLaboratories,
  isDataLoaded: false,
};

const AppStateContext = createContext<AppState>(initialState);
const AppDispatchContext = createContext<Dispatch<Action>>(() => null);

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case "ADD_PRODUCTS":
      // Replace existing products with the new import
      return { ...state, products: action.payload, isDataLoaded: true };
    case "CLEAR_PRODUCTS":
        return { ...state, products: [], isDataLoaded: false };
    case "ADD_PRODUCT":
      return { ...state, products: [...state.products, action.payload] };
    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };
    case "SET_DATA_LOADED":
      return { ...state, isDataLoaded: action.payload };
    default:
      return state;
  }
};

const getInitialState = (): AppState => {
    if (typeof window === 'undefined') {
        return initialState;
    }
    try {
        const item = window.localStorage.getItem('pharmaCentralState');
        const parsedItem = item ? JSON.parse(item) : initialState;
        
        // Ensure static data is always fresh, but keep products from storage
        return {
          ...initialState, // Start with default pharmacies and labs
          ...parsedItem,   // Override with stored data (which includes products)
          pharmacies: initialPharmacies, // Explicitly set fresh pharmacies
          laboratories: initialLaboratories, // Explicitly set fresh labs
        };
    } catch (error) {
        console.warn('Error reading localStorage:', error);
        return initialState;
    }
}


export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, getInitialState());

  useEffect(() => {
    if (typeof window !== 'undefined') {
        try {
            window.localStorage.setItem('pharmaCentralState', JSON.stringify(state));
        } catch (error) {
            console.warn('Error writing to localStorage:', error);
        }
    }
  }, [state]);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error("useAppState must be used within an AppProvider");
  }
  return context;
};

export const useAppDispatch = () => {
  const context = useContext(AppDispatchContext);
  if (context === undefined) {
    throw new Error("useAppDispatch must be used within an AppProvider");
  }
  return context;
};

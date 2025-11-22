import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Store, ShoppingList, PriceAlert, EssentialItem } from '@/types';

interface AppContextType {
  // Stores
  stores: Store[];
  selectedStore: Store | null;
  setSelectedStore: (store: Store | null) => void;
  
  // Shopping Lists
  currentList: ShoppingList | null;
  setCurrentList: (list: ShoppingList | null) => void;
  
  // Essentials
  selectedEssentials: EssentialItem[];
  setSelectedEssentials: (items: EssentialItem[]) => void;
  addEssential: (item: EssentialItem) => void;
  removeEssential: (itemId: string) => void;
  
  // Price Alerts
  activeAlerts: PriceAlert[];
  setActiveAlerts: (alerts: PriceAlert[]) => void;
  
  // UI State
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Filters
  categoryFilter: string[];
  setCategoryFilter: (categories: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Stores
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  
  // Shopping Lists
  const [currentList, setCurrentList] = useState<ShoppingList | null>(null);
  
  // Essentials
  const [selectedEssentials, setSelectedEssentials] = useState<EssentialItem[]>([]);
  
  // Price Alerts
  const [activeAlerts, setActiveAlerts] = useState<PriceAlert[]>([]);
  
  // UI State
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filters
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  // Load initial data
  useEffect(() => {
    loadStores();
    loadFromLocalStorage();
  }, []);

  // Save to localStorage when essentials change
  useEffect(() => {
    if (selectedEssentials.length > 0) {
      localStorage.setItem('selectedEssentials', JSON.stringify(selectedEssentials));
    }
  }, [selectedEssentials]);

  function loadStores() {
    // Mock data - replace with actual API call
    const mockStores: Store[] = [
      {
        id: '1',
        name: 'Walmart Supercenter',
        chain: 'walmart',
        location: {
          lat: 32.7157,
          lng: -117.1611,
          address: '123 Main St, San Diego, CA 92101',
        },
        hours: '6am - 11pm',
        phone: '(619) 555-0123',
      },
      {
        id: '2',
        name: 'Kroger',
        chain: 'kroger',
        location: {
          lat: 32.7357,
          lng: -117.1511,
          address: '456 Market St, San Diego, CA 92102',
        },
        hours: '7am - 10pm',
        phone: '(619) 555-0456',
      },
      {
        id: '3',
        name: 'Target',
        chain: 'target',
        location: {
          lat: 32.7257,
          lng: -117.1411,
          address: '789 Shopping Blvd, San Diego, CA 92103',
        },
        hours: '8am - 10pm',
        phone: '(619) 555-0789',
      },
    ];
    setStores(mockStores);
  }

  function loadFromLocalStorage() {
    try {
      const savedEssentials = localStorage.getItem('selectedEssentials');
      if (savedEssentials) {
        setSelectedEssentials(JSON.parse(savedEssentials));
      }
      
      const savedStore = localStorage.getItem('selectedStore');
      if (savedStore) {
        setSelectedStore(JSON.parse(savedStore));
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  }

  function addEssential(item: EssentialItem) {
    setSelectedEssentials(prev => {
      const exists = prev.some(e => e.id === item.id);
      if (exists) return prev;
      return [...prev, item];
    });
  }

  function removeEssential(itemId: string) {
    setSelectedEssentials(prev => prev.filter(e => e.id !== itemId));
  }

  useEffect(() => {
    if (selectedStore) {
      localStorage.setItem('selectedStore', JSON.stringify(selectedStore));
    }
  }, [selectedStore]);

  const value: AppContextType = {
    // Stores
    stores,
    selectedStore,
    setSelectedStore,
    
    // Shopping Lists
    currentList,
    setCurrentList,
    
    // Essentials
    selectedEssentials,
    setSelectedEssentials,
    addEssential,
    removeEssential,
    
    // Price Alerts
    activeAlerts,
    setActiveAlerts,
    
    // UI State
    sidebarOpen,
    setSidebarOpen,
    searchQuery,
    setSearchQuery,
    
    // Filters
    categoryFilter,
    setCategoryFilter,
    priceRange,
    setPriceRange,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

import React, { useState, useEffect } from 'react';
import { Search, Plus, Minus, Check, X, Filter, Download, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/contexts/AppContext';
import { EssentialItem, EssentialsCategory } from '@/types';
import { toast } from 'sonner';
import { exportToCSV } from '@/lib/utils';
import essentialsData from '@/data/essentials_categories.json';

function EssentialsPicker() {
  const { selectedEssentials, setSelectedEssentials, addEssential, removeEssential } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const categories = Object.keys(essentialsData.categories);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  const handleItemToggle = (category: string, item: string) => {
    const existingItem = selectedEssentials.find(
      e => e.name === item && e.category === category
    );

    if (existingItem) {
      removeEssential(existingItem.id);
      toast.success(`Removed ${item} from your essentials`);
    } else {
      const newItem: EssentialItem = {
        id: `${category}-${item}-${Date.now()}`,
        name: item,
        category,
        priority: 'medium',
        selected: true,
      };
      addEssential(newItem);
      toast.success(`Added ${item} to your essentials`);
    }
  };

  const isItemSelected = (category: string, item: string) => {
    return selectedEssentials.some(
      e => e.name === item && e.category === category
    );
  };

  const filteredCategories = searchQuery
    ? categories.filter(cat => {
        const categoryData = essentialsData.categories[cat as keyof typeof essentialsData.categories] as any;
        const items = categoryData.items || [];
        return (
          cat.toLowerCase().includes(searchQuery.toLowerCase()) ||
          items.some((item: string) => 
            item.toLowerCase().includes(searchQuery.toLowerCase())
          )
        );
      })
    : selectedCategory === 'all'
    ? categories
    : categories.filter(cat => cat === selectedCategory);

  const exportList = () => {
    if (selectedEssentials.length === 0) {
      toast.error('No items selected to export');
      return;
    }
    exportToCSV(selectedEssentials, `shopping-essentials-${Date.now()}`);
    toast.success('List exported successfully!');
  };

  const clearAll = () => {
    setSelectedEssentials([]);
    toast.success('All items cleared');
  };

  const selectAllInCategory = (category: string) => {
    const categoryData = essentialsData.categories[category as keyof typeof essentialsData.categories] as any;
    const items = categoryData.items || [];
    
    items.forEach((item: string) => {
      if (!isItemSelected(category, item)) {
        const newItem: EssentialItem = {
          id: `${category}-${item}-${Date.now()}`,
          name: item,
          category,
          priority: 'medium',
          selected: true,
        };
        addEssential(newItem);
      }
    });
    
    toast.success(`Added all ${category} items`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Shopping Essentials</h1>
        <p className="mt-2 text-gray-600">
          Select your regular shopping items to track prices and create lists
        </p>
      </div>

      {/* Stats Bar */}
      <div className="bg-blue-50 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-blue-600 font-medium">Selected Items</p>
            <p className="text-2xl font-bold text-blue-900">{selectedEssentials.length}</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={exportList}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm" onClick={clearAll}>
              <X className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search essentials..."
            className="w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <select
          className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map(category => {
          const categoryData = essentialsData.categories[category as keyof typeof essentialsData.categories] as any;
          const items = categoryData.items || [];
          const selectedCount = items.filter((item: string) => 
            isItemSelected(category, item)
          ).length;

          return (
            <Card key={category} className="overflow-hidden">
              <CardHeader 
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => toggleCategory(category)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </CardTitle>
                    <CardDescription>
                      {selectedCount} of {items.length} selected
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectAllInCategory(category);
                    }}
                  >
                    Select All
                  </Button>
                </div>
              </CardHeader>
              
              {expandedCategories.has(category) && (
                <CardContent className="pt-0">
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {items.map((item: string) => {
                      const isSelected = isItemSelected(category, item);
                      
                      return (
                        <div
                          key={item}
                          className={`flex items-center justify-between p-2 rounded-md cursor-pointer transition-colors ${
                            isSelected 
                              ? 'bg-blue-50 border border-blue-200' 
                              : 'hover:bg-gray-50 border border-transparent'
                          }`}
                          onClick={() => handleItemToggle(category, item)}
                        >
                          <span className={`text-sm ${
                            isSelected ? 'font-medium text-blue-900' : 'text-gray-700'
                          }`}>
                            {item}
                          </span>
                          {isSelected && (
                            <Check className="h-4 w-4 text-blue-600" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {/* Floating Action */}
      {selectedEssentials.length > 0 && (
        <div className="fixed bottom-6 right-6">
          <Button 
            size="lg"
            className="shadow-lg"
            onClick={() => {
              toast.success('Creating shopping list from selected items...');
              // Navigate to lists page or create list
            }}
          >
            Create List ({selectedEssentials.length} items)
          </Button>
        </div>
      )}
    </div>
  );
}

export default EssentialsPicker;

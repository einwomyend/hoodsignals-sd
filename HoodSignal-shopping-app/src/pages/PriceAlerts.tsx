import React, { useState } from 'react';
import { Bell, Plus, TrendingDown, Store, Calendar, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/contexts/AppContext';
import { formatPrice, formatDate } from '@/lib/utils';
import { toast } from 'sonner';

function PriceAlerts() {
  const { activeAlerts, setActiveAlerts } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  // Mock data for demonstration
  const mockAlerts = [
    {
      id: '1',
      productName: 'Organic Milk',
      targetPrice: 3.99,
      currentPrice: 5.99,
      store: 'Kroger',
      createdAt: new Date(Date.now() - 86400000),
      isActive: true,
    },
    {
      id: '2',
      productName: 'Whole Wheat Bread',
      targetPrice: 2.49,
      currentPrice: 3.99,
      store: 'Walmart',
      createdAt: new Date(Date.now() - 172800000),
      isActive: true,
    },
    {
      id: '3',
      productName: 'Free Range Eggs',
      targetPrice: 4.99,
      currentPrice: 4.89,
      store: 'Target',
      createdAt: new Date(Date.now() - 259200000),
      isActive: true,
    },
  ];

  const handleCreateAlert = () => {
    toast.success('Price alert created successfully!');
    setShowCreateModal(false);
  };

  const handleDeleteAlert = (id: string) => {
    toast.success('Price alert removed');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Price Alerts</h1>
          <p className="mt-2 text-gray-600">
            Get notified when prices drop on your favorite items
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Alert
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Alerts</p>
              <p className="text-3xl font-bold">12</p>
            </div>
            <Bell className="h-8 w-8 text-blue-600" />
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-gray-600">Triggered Today</p>
              <p className="text-3xl font-bold">3</p>
            </div>
            <TrendingDown className="h-8 w-8 text-green-600" />
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Savings</p>
              <p className="text-3xl font-bold">$2.45</p>
            </div>
            <DollarSign className="h-8 w-8 text-purple-600" />
          </CardContent>
        </Card>
      </div>

      {/* Alerts List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Price Alerts</CardTitle>
          <CardDescription>
            Track price changes on your selected items
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockAlerts.map((alert) => {
            const priceDiff = alert.currentPrice - alert.targetPrice;
            const isTriggered = alert.currentPrice <= alert.targetPrice;
            
            return (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border ${
                  isTriggered ? 'bg-green-50 border-green-200' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h3 className="font-medium text-lg">{alert.productName}</h3>
                      {isTriggered && (
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          Target Hit!
                        </span>
                      )}
                    </div>
                    
                    <div className="mt-2 flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Store className="h-4 w-4 mr-1" />
                        {alert.store}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(alert.createdAt)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="space-y-1">
                      <div>
                        <span className="text-sm text-gray-500">Current: </span>
                        <span className={`font-medium ${
                          isTriggered ? 'text-green-600' : 'text-gray-900'
                        }`}>
                          {formatPrice(alert.currentPrice)}
                        </span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Target: </span>
                        <span className="font-medium">{formatPrice(alert.targetPrice)}</span>
                      </div>
                      {!isTriggered && (
                        <div className="text-xs text-gray-500">
                          {formatPrice(priceDiff)} above target
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="ml-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteAlert(alert.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}

export default PriceAlerts;

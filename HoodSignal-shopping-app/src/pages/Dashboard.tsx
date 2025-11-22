import React from 'react';
import { 
  TrendingDown, 
  ShoppingCart, 
  Bell, 
  DollarSign,
  Package,
  MapPin,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { formatPrice, formatRelativeTime } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const { user } = useAuth();
  const { selectedStore, activeAlerts, selectedEssentials } = useApp();
  const navigate = useNavigate();

  // Mock data for demonstration
  const stats = {
    totalSaved: 234.56,
    activeAlerts: activeAlerts.length || 12,
    listsCount: 5,
    essentialsCount: selectedEssentials.length || 24,
  };

  const recentAlerts = [
    { id: '1', product: 'Organic Milk', oldPrice: 5.99, newPrice: 3.99, store: 'Kroger', time: new Date(Date.now() - 3600000) },
    { id: '2', product: 'Whole Wheat Bread', oldPrice: 4.49, newPrice: 2.99, store: 'Walmart', time: new Date(Date.now() - 7200000) },
    { id: '3', product: 'Free Range Eggs', oldPrice: 6.99, newPrice: 4.99, store: 'Target', time: new Date(Date.now() - 10800000) },
  ];

  const trendingItems = [
    { name: 'Avocados', change: -15, trend: 'down' as const },
    { name: 'Ground Beef', change: 8, trend: 'up' as const },
    { name: 'Bananas', change: -5, trend: 'down' as const },
    { name: 'Chicken Breast', change: 12, trend: 'up' as const },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name || 'Shopper'}!
          </h1>
          <p className="mt-2 text-gray-600">
            Here's what's happening with your shopping and savings.
          </p>
        </div>
        
        {selectedStore && (
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>Shopping at {selectedStore.name}</span>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Saved</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPrice(stats.totalSaved)}</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeAlerts}</div>
            <p className="text-xs text-muted-foreground">
              3 triggered today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Shopping Lists</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.listsCount}</div>
            <p className="text-xs text-muted-foreground">
              2 shared with family
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tracked Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.essentialsCount}</div>
            <p className="text-xs text-muted-foreground">
              Across 8 categories
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Price Drops */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Price Drops</CardTitle>
            <CardDescription>
              Items that hit your target price
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium">{alert.product}</p>
                  <p className="text-sm text-gray-500">
                    {alert.store} • {formatRelativeTime(alert.time)}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm line-through text-gray-400">
                      {formatPrice(alert.oldPrice)}
                    </span>
                    <span className="font-medium text-green-600">
                      {formatPrice(alert.newPrice)}
                    </span>
                  </div>
                  <p className="text-xs text-green-600">
                    Save {formatPrice(alert.oldPrice - alert.newPrice)}
                  </p>
                </div>
              </div>
            ))}
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => navigate('/alerts')}
            >
              View All Alerts
            </Button>
          </CardContent>
        </Card>

        {/* Trending Prices */}
        <Card>
          <CardHeader>
            <CardTitle>Price Trends</CardTitle>
            <CardDescription>
              This week's price movements
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {trendingItems.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    item.trend === 'down' 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {item.trend === 'down' ? (
                      <TrendingDown className="h-4 w-4" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </div>
                  <span className="font-medium">{item.name}</span>
                </div>
                <div className={`flex items-center space-x-1 ${
                  item.trend === 'down' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {item.trend === 'down' ? (
                    <ArrowDownRight className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                  <span className="font-medium">{Math.abs(item.change)}%</span>
                </div>
              </div>
            ))}
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => navigate('/analytics')}
            >
              View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Get started with your shopping tasks
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button 
            variant="outline" 
            className="h-20 flex-col"
            onClick={() => navigate('/essentials')}
          >
            <ShoppingCart className="h-6 w-6 mb-2" />
            <span>Pick Essentials</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-20 flex-col"
            onClick={() => navigate('/alerts')}
          >
            <Bell className="h-6 w-6 mb-2" />
            <span>Set Alert</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-20 flex-col"
            onClick={() => navigate('/lists')}
          >
            <Package className="h-6 w-6 mb-2" />
            <span>Create List</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-20 flex-col"
            onClick={() => navigate('/analytics')}
          >
            <TrendingDown className="h-6 w-6 mb-2" />
            <span>View Trends</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default Dashboard;

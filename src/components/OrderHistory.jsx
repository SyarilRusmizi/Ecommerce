import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  RotateCcw,
  Eye,
  Download,
  Star,
  MapPin,
  Calendar,
  CreditCard
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const OrderHistory = () => {
  const { state, dispatch } = useApp();
  const { orderHistory, user } = state;
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const handleBackToShop = () => {
    dispatch({ type: 'SET_ORDER_HISTORY_PAGE', payload: false });
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
  };

  const handleReorder = (orderId) => {
    dispatch({ type: 'REORDER', payload: orderId });
    alert('Items have been added to your cart! 🛒');
  };

  const handleTrackOrder = (trackingNumber, carrier) => {
    // Simulate tracking - in real app, this would open carrier's tracking page
    alert(`Tracking ${trackingNumber} with ${carrier}\n\nThis would normally open the carrier's tracking page.`);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-blue-500" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'cancelled':
        return <Package className="w-5 h-5 text-red-500" />;
      default:
        return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'shipped':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const filteredOrders = orderHistory.filter(order => 
    filterStatus === 'all' || order.status === filterStatus
  );

  if (selectedOrder) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => setSelectedOrder(null)}
              className="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mb-4 transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Orders
            </button>
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Order Details</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Order #{selectedOrder.id}</p>
              </div>
              <div className="text-right">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOrder.status)}`}>
                  {getStatusIcon(selectedOrder.status)}
                  <span className="ml-2 capitalize">{selectedOrder.status}</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Ordered on {formatDate(selectedOrder.date)}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Items */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 transition-colors duration-300">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Order Items</h2>
                <div className="space-y-4">
                  {selectedOrder.items.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors duration-300">
                      <div className="flex items-center space-x-4">
                        <span className="text-3xl">{item.image}</span>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">{item.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Quantity: {item.quantity}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">${item.price} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-300">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Shipping Address
                </h2>
                <div className="text-gray-600 dark:text-gray-300">
                  <p className="font-medium">{selectedOrder.shipping.firstName} {selectedOrder.shipping.lastName}</p>
                  <p>{selectedOrder.shipping.address}</p>
                  <p>{selectedOrder.shipping.city}, {selectedOrder.shipping.state} {selectedOrder.shipping.zipCode}</p>
                </div>
              </div>
            </div>

            {/* Order Summary & Actions */}
            <div className="space-y-6">
              {/* Order Summary */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-300">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Order Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
                    <span className="text-gray-900 dark:text-white">${(selectedOrder.total * 0.85).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Shipping:</span>
                    <span className="text-gray-900 dark:text-white">${(selectedOrder.total * 0.05).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Tax:</span>
                    <span className="text-gray-900 dark:text-white">${(selectedOrder.total * 0.10).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">Total:</span>
                      <span className="text-xl font-bold text-blue-600 dark:text-blue-400">${selectedOrder.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tracking Info */}
              {selectedOrder.tracking && (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-300">
                  <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white flex items-center">
                    <Truck className="w-5 h-5 mr-2" />
                    Tracking Information
                  </h2>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Tracking Number:</p>
                      <p className="font-mono text-gray-900 dark:text-white">{selectedOrder.tracking.number}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Carrier:</p>
                      <p className="text-gray-900 dark:text-white">{selectedOrder.tracking.carrier}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Estimated Delivery:</p>
                      <p className="text-gray-900 dark:text-white">{formatDate(selectedOrder.tracking.estimatedDelivery)}</p>
                    </div>
                    <button
                      onClick={() => handleTrackOrder(selectedOrder.tracking.number, selectedOrder.tracking.carrier)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition duration-300 mt-4"
                    >
                      Track Package
                    </button>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-300">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Actions</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => handleReorder(selectedOrder.id)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition duration-300 flex items-center justify-center"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reorder Items
                  </button>
                  <button className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg font-medium transition duration-300 flex items-center justify-center">
                    <Download className="w-4 h-4 mr-2" />
                    Download Invoice
                  </button>
                  {selectedOrder.status === 'delivered' && (
                    <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-4 rounded-lg font-medium transition duration-300 flex items-center justify-center">
                      <Star className="w-4 h-4 mr-2" />
                      Leave Review
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleBackToShop}
            className="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mb-4 transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Shop
          </button>
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Order History</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Welcome back, {user?.firstName}! Here are your recent orders.
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {orderHistory.length} Orders
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total orders placed</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8">
              {[
                { key: 'all', label: 'All Orders', count: orderHistory.length },
                { key: 'processing', label: 'Processing', count: orderHistory.filter(o => o.status === 'processing').length },
                { key: 'shipped', label: 'Shipped', count: orderHistory.filter(o => o.status === 'shipped').length },
                { key: 'delivered', label: 'Delivered', count: orderHistory.filter(o => o.status === 'delivered').length }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setFilterStatus(tab.key)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-300 ${
                    filterStatus === tab.key
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No orders found</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {filterStatus === 'all' 
                ? "You haven't placed any orders yet." 
                : `No orders with status "${filterStatus}".`
              }
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map(order => (
              <div key={order.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-300">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Order #{order.id}
                    </h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(order.date)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                        <CreditCard className="w-4 h-4 mr-1" />
                        ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span className="ml-2 capitalize">{order.status}</span>
                    </div>
                  </div>
                </div>

                {/* Order Items Preview */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex -space-x-2">
                    {order.items.slice(0, 3).map((item, index) => (
                      <div key={index} className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-xl border-2 border-white dark:border-gray-800">
                        {item.image}
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="w-12 h-12 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-300 border-2 border-white dark:border-gray-800">
                        +{order.items.length - 3}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {order.items.map(item => item.name).join(', ')}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleViewOrder(order)}
                      className="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium transition-colors duration-300"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </button>
                    {order.tracking && (
                      <button
                        onClick={() => handleTrackOrder(order.tracking.number, order.tracking.carrier)}
                        className="flex items-center text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 text-sm font-medium transition-colors duration-300"
                      >
                        <Truck className="w-4 h-4 mr-1" />
                        Track Order
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => handleReorder(order.id)}
                    className="flex items-center bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reorder
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
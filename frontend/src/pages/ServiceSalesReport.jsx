import React, { useState, useEffect } from 'react';
import { serviceSalesAPI, servicesAPI, usersAPI } from '../utils/api';
import { TrendingUp, DollarSign, Users, Clock, Filter, Download, BarChart3, ArrowUpDown } from 'lucide-react';
import toast from 'react-hot-toast';
import DataTable from '../components/DataTable';

const ServiceSalesReport = () => {
  const [sales, setSales] = useState([]);
  const [stats, setStats] = useState({});
  const [services, setServices] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filters, setFilters] = useState({
    paymentStatus: '',
    serviceId: '',
    customerId: '',
    category: '',
    startDate: '',
    endDate: '',
    minAmount: '',
    maxAmount: ''
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchSales();
  }, [filters, sortBy, sortOrder]);

  const fetchInitialData = async () => {
    try {
      const [servicesRes, customersRes, statsRes] = await Promise.all([
        servicesAPI.getServices(),
        usersAPI.getUsers({ role: 'customer' }),
        serviceSalesAPI.getStats()
      ]);
      
      setServices(servicesRes.data);
      setCustomers(customersRes.data.users || customersRes.data);
      setStats(statsRes.data);
    } catch (error) {
      toast.error('Failed to fetch initial data');
    }
  };

  const fetchSales = async () => {
    try {
      setLoading(true);
      const response = await serviceSalesAPI.getSales({
        ...filters,
        sortBy,
        sortOrder,
        limit: 100
      });
      
      let salesData = response.data.sales || response.data;
      
      // Client-side sorting and filtering for advanced options
      if (filters.minAmount) {
        salesData = salesData.filter(sale => sale.totalAmount >= parseFloat(filters.minAmount));
      }
      if (filters.maxAmount) {
        salesData = salesData.filter(sale => sale.totalAmount <= parseFloat(filters.maxAmount));
      }
      if (filters.category) {
        salesData = salesData.filter(sale => sale.service?.category === filters.category);
      }

      // Sort by amount if needed
      if (sortBy === 'amount') {
        salesData.sort((a, b) => {
          const comparison = a.totalAmount - b.totalAmount;
          return sortOrder === 'desc' ? -comparison : comparison;
        });
      }

      setSales(salesData);
    } catch (error) {
      toast.error('Failed to fetch sales data');
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const getTopServices = () => {
    const serviceStats = {};
    sales.forEach(sale => {
      const serviceName = sale.serviceName;
      if (!serviceStats[serviceName]) {
        serviceStats[serviceName] = { count: 0, revenue: 0 };
      }
      serviceStats[serviceName].count += sale.quantity;
      serviceStats[serviceName].revenue += sale.totalAmount;
    });
    
    return Object.entries(serviceStats)
      .sort(([,a], [,b]) => b.revenue - a.revenue)
      .slice(0, 5);
  };

  const getTopCustomers = () => {
    const customerStats = {};
    sales.forEach(sale => {
      const customerName = sale.customerName || 'Unknown';
      if (!customerStats[customerName]) {
        customerStats[customerName] = { count: 0, revenue: 0 };
      }
      customerStats[customerName].count += 1;
      customerStats[customerName].revenue += sale.totalAmount;
    });
    
    return Object.entries(customerStats)
      .sort(([,a], [,b]) => b.revenue - a.revenue)
      .slice(0, 5);
  };

  const columns = [
    {
      key: 'date',
      header: (
        <button onClick={() => handleSort('date')} className="flex items-center space-x-1">
          <span>Date</span>
          <ArrowUpDown className="h-3 w-3" />
        </button>
      ),
      accessor: 'createdAt',
      render: (sale) => new Date(sale.createdAt).toLocaleDateString('en-GB')
    },
    {
      key: 'service',
      header: 'Service',
      accessor: 'serviceName'
    },
    {
      key: 'customer',
      header: 'Customer',
      accessor: 'customerName',
      render: (sale) => (
        <div>
          <div className="font-medium">{sale.customerName}</div>
          {sale.customerPhone && (
            <div className="text-xs text-gray-500">{sale.customerPhone}</div>
          )}
        </div>
      )
    },
    {
      key: 'quantity',
      header: (
        <button onClick={() => handleSort('quantity')} className="flex items-center space-x-1">
          <span>Qty</span>
          <ArrowUpDown className="h-3 w-3" />
        </button>
      ),
      accessor: 'quantity'
    },
    {
      key: 'unitPrice',
      header: 'Unit Price',
      accessor: 'unitPrice',
      render: (sale) => `৳${sale.unitPrice}`
    },
    {
      key: 'totalAmount',
      header: (
        <button onClick={() => handleSort('amount')} className="flex items-center space-x-1">
          <span>Total</span>
          <ArrowUpDown className="h-3 w-3" />
        </button>
      ),
      accessor: 'totalAmount',
      render: (sale) => `৳${sale.totalAmount}`
    },
    {
      key: 'paidAmount',
      header: 'Paid',
      accessor: 'paidAmount',
      render: (sale) => `৳${sale.paidAmount}`
    },
    {
      key: 'dueAmount',
      header: 'Due',
      accessor: 'dueAmount',
      render: (sale) => (
        <span className={sale.dueAmount > 0 ? 'text-red-600 font-medium' : 'text-green-600'}>
          ৳{sale.dueAmount}
        </span>
      )
    },
    {
      key: 'paymentStatus',
      header: 'Status',
      accessor: 'paymentStatus',
      render: (sale) => (
        <span className={`px-2 py-1 text-xs rounded-full font-medium ${
          sale.paymentStatus === 'paid' 
            ? 'bg-green-100 text-green-800'
            : sale.paymentStatus === 'partial'
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {sale.paymentStatus.charAt(0).toUpperCase() + sale.paymentStatus.slice(1)}
        </span>
      )
    }
  ];

  const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
  const totalPaid = sales.reduce((sum, sale) => sum + sale.paidAmount, 0);
  const totalDue = sales.reduce((sum, sale) => sum + sale.dueAmount, 0);

  if (loading && sales.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Service Sales Report</h1>
          <p className="mt-1 text-sm text-gray-600">Comprehensive analytics and sales history</p>
        </div>
        <button
          onClick={() => window.print()}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 mt-4 sm:mt-0"
        >
          <Download className="h-4 w-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <p className="text-2xl font-semibold text-green-600">৳{totalRevenue}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Paid</p>
              <p className="text-2xl font-semibold text-blue-600">৳{totalPaid}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-red-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Due</p>
              <p className="text-2xl font-semibold text-red-600">৳{totalDue}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Orders</p>
              <p className="text-2xl font-semibold text-purple-600">{sales.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Services & Customers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Top Services by Revenue
          </h3>
          <div className="space-y-2">
            {getTopServices().map(([service, data], index) => (
              <div key={service} className="flex justify-between items-center">
                <span className="text-sm">{index + 1}. {service}</span>
                <span className="font-medium">৳{data.revenue}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Top Customers by Revenue
          </h3>
          <div className="space-y-2">
            {getTopCustomers().map(([customer, data], index) => (
              <div key={customer} className="flex justify-between items-center">
                <span className="text-sm">{index + 1}. {customer}</span>
                <span className="font-medium">৳{data.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex items-center space-x-2 mb-4">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Advanced Filters</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          <select
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            value={filters.paymentStatus}
            onChange={(e) => setFilters({ ...filters, paymentStatus: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="due">Due</option>
            <option value="partial">Partial</option>
          </select>
          
          <select
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            value={filters.serviceId}
            onChange={(e) => setFilters({ ...filters, serviceId: e.target.value })}
          >
            <option value="">All Services</option>
            {services.map(service => (
              <option key={service._id} value={service._id}>{service.name}</option>
            ))}
          </select>
          
          <select
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            value={filters.customerId}
            onChange={(e) => setFilters({ ...filters, customerId: e.target.value })}
          >
            <option value="">All Customers</option>
            {customers.map(customer => (
              <option key={customer._id} value={customer._id}>{customer.name}</option>
            ))}
          </select>
          
          <select
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">All Categories</option>
            <option value="photocopy">Photocopy</option>
            <option value="printing">Printing</option>
            <option value="photo">Photo</option>
            <option value="scanning">Scanning</option>
            <option value="lamination">Lamination</option>
            <option value="online_application">Online Application</option>
          </select>
          
          <input
            type="date"
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
            placeholder="Start Date"
          />
          
          <input
            type="date"
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            value={filters.endDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
            placeholder="End Date"
          />
          
          <input
            type="number"
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            value={filters.minAmount}
            onChange={(e) => setFilters({ ...filters, minAmount: e.target.value })}
            placeholder="Min Amount"
          />
          
          <button
            onClick={() => setFilters({ paymentStatus: '', serviceId: '', customerId: '', category: '', startDate: '', endDate: '', minAmount: '', maxAmount: '' })}
            className="px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <DataTable
          data={sales}
          columns={columns}
        />
      </div>
    </div>
  );
};

export default ServiceSalesReport;
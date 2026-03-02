import React, { useState, useEffect } from 'react';
import { serviceSalesAPI } from '../utils/api';
import { TrendingUp, DollarSign, Users, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import DataTable from '../components/DataTable';

const ServiceSales = () => {
  const [sales, setSales] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    paymentStatus: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      const [salesRes, statsRes] = await Promise.all([
        serviceSalesAPI.getSales(filters),
        serviceSalesAPI.getStats()
      ]);
      
      setSales(salesRes.data.sales || salesRes.data);
      setStats(statsRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentUpdate = async (saleId, paidAmount) => {
    try {
      await serviceSalesAPI.updateSale(saleId, { paidAmount });
      toast.success('Payment updated successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to update payment');
    }
  };

  const columns = [
    {
      key: 'date',
      header: 'Date',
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
          <div>{sale.customerName || 'Walk-in'}</div>
          {sale.customerPhone && (
            <div className="text-xs text-gray-500">{sale.customerPhone}</div>
          )}
        </div>
      )
    },
    {
      key: 'quantity',
      header: 'Qty',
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
      header: 'Total',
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
    },
    {
      key: 'handledBy',
      header: 'Handled By',
      accessor: 'handledBy',
      render: (sale) => sale.handledBy?.name || 'N/A'
    }
  ];

  if (loading) {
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
          <h1 className="text-2xl font-semibold text-gray-900">Service Sales</h1>
          <p className="mt-1 text-sm text-gray-600">Track and manage service sales analytics</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Today's Sales</p>
              <p className="text-2xl font-semibold text-green-600">৳{stats.today?.totalSales || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Today's Paid</p>
              <p className="text-2xl font-semibold text-blue-600">৳{stats.today?.totalPaid || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-red-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Today's Due</p>
              <p className="text-2xl font-semibold text-red-600">৳{stats.today?.totalDue || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Today's Orders</p>
              <p className="text-2xl font-semibold text-purple-600">{stats.today?.count || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={filters.paymentStatus}
              onChange={(e) => setFilters({ ...filters, paymentStatus: e.target.value })}
            >
              <option value="">All Status</option>
              <option value="paid">Paid</option>
              <option value="due">Due</option>
              <option value="partial">Partial</option>
            </select>
          </div>
          <div>
            <input
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
            />
          </div>
          <div>
            <input
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
            />
          </div>
          <div>
            <button
              onClick={() => setFilters({ paymentStatus: '', startDate: '', endDate: '' })}
              className="w-full px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
            >
              Clear
            </button>
          </div>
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

export default ServiceSales;
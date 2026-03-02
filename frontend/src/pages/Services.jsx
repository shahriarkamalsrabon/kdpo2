import React, { useState, useEffect } from 'react';
import { servicesAPI, serviceSalesAPI, usersAPI } from '../utils/api';
import { Plus, ShoppingCart, DollarSign, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import DataTable from '../components/DataTable';
import { t } from '../utils/translations';

const SellServiceForm = ({ service, onSubmit, onCancel, isAdvanced = false }) => {
  const [formData, setFormData] = useState({
    quantity: 1,
    unitPrice: service?.price || 0,
    customer: '',
    paymentStatus: 'paid',
    paidAmount: 0,
    notes: ''
  });
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    if (isAdvanced) {
      fetchCustomers();
    }
    const total = formData.quantity * formData.unitPrice;
    setFormData(prev => ({
      ...prev,
      paidAmount: prev.paymentStatus === 'paid' ? total : prev.paidAmount
    }));
  }, [formData.quantity, formData.unitPrice, formData.paymentStatus, isAdvanced]);

  const fetchCustomers = async () => {
    try {
      console.log('SellServiceForm: Fetching customers with role: customer');
      const response = await usersAPI.getUsers({ role: 'customer' });
      console.log('SellServiceForm response:', response);
      const customerData = response.data.users || response.data || [];
      console.log('SellServiceForm customers:', customerData);
      setCustomers(customerData);
    } catch (error) {
      console.error('Failed to fetch customers');
    }
  };

  const totalAmount = formData.quantity * formData.unitPrice;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAdvanced && !formData.customer) {
      toast.error(t('pleaseSelectCustomer'));
      return;
    }
    onSubmit({
      serviceId: service._id,
      ...formData,
      totalAmount
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-gray-50 p-3 rounded">
        <h4 className="font-medium">{service?.name}</h4>
        <p className="text-sm text-gray-600">Base Price: ৳{service?.price}</p>
      </div>

      {isAdvanced && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Customer *</label>
          <select
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.customer}
            onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
          >
            <option value="">Select Customer</option>
            {customers.map(customer => (
              <option key={customer._id} value={customer._id}>
                {customer.name} - {customer.phone}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
          <input
            type="number"
            min="1"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Unit Price (৳) *</label>
          <input
            type="number"
            step="0.01"
            min="0"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.unitPrice}
            onChange={(e) => setFormData({ ...formData, unitPrice: parseFloat(e.target.value) || 0 })}
          />
        </div>
      </div>

      {isAdvanced && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Status</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.paymentStatus}
              onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value })}
            >
              <option value="paid">Paid</option>
              <option value="due">Due</option>
              <option value="partial">Partial</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Paid Amount (৳)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max={totalAmount}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.paidAmount}
              onChange={(e) => setFormData({ ...formData, paidAmount: parseFloat(e.target.value) || 0 })}
            />
          </div>
        </>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={2}
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Additional notes..."
        />
      </div>

      <div className="bg-blue-50 p-3 rounded">
        <div className="flex justify-between text-sm">
          <span>Total Amount:</span>
          <span className="font-semibold">৳{totalAmount}</span>
        </div>
        {isAdvanced && (
          <>
            <div className="flex justify-between text-sm">
              <span>Paid Amount:</span>
              <span>৳{formData.paidAmount}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Due Amount:</span>
              <span className="text-red-600">৳{Math.max(0, totalAmount - formData.paidAmount)}</span>
            </div>
          </>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Complete Sale
        </button>
      </div>
    </form>
  );
};

const ServiceForm = ({ service, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    maxPrice: '',
    unit: '',
    notes: '',
    ...service
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="form-grid">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Service Name *</label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
          <select
            required
            className="select-field"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="">Select Category</option>
            <option value="photocopy">Photocopy</option>
            <option value="printing">Printing</option>
            <option value="photo">Photo Services</option>
            <option value="online_application">Online Application</option>
            <option value="scanning">Scanning</option>
            <option value="lamination">Lamination</option>
            <option value="cv">CV Services</option>
            <option value="data_entry">Data Entry</option>
            <option value="id_card">ID Card</option>
            <option value="compose">Compose</option>
            <option value="result_card">Result Card</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Price (৳) *</label>
          <input
            type="number"
            step="0.01"
            required
            className="input-field"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Price (৳)</label>
          <input
            type="number"
            step="0.01"
            className="input-field"
            value={formData.maxPrice}
            onChange={(e) => setFormData({ ...formData, maxPrice: e.target.value })}
            placeholder="Optional max price"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
          <select
            className="select-field"
            value={formData.unit}
            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
          >
            <option value="">Select Unit</option>
            <option value="per_page">Per Page</option>
            <option value="per_copy">Per Copy</option>
            <option value="per_piece">Per Piece</option>
            <option value="per_service">Per Service</option>
            <option value="per_hour">Per Hour</option>
            <option value="per_item">Per Item</option>
            <option value="per_photo">Per Photo</option>
            <option value="per_application">Per Application</option>
            <option value="per_file">Per File</option>
            <option value="per_email">Per Email</option>
            <option value="per_cv">Per CV</option>
            <option value="per_cell">Per Cell</option>
            <option value="per_card">Per Card</option>
            <option value="fixed">Fixed Price</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          className="input-field"
          rows={2}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Enter service description..."
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea
          className="input-field"
          rows={2}
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Additional notes or conditions..."
        />
      </div>
      <div className="flex justify-end space-x-3">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {service ? 'Update' : 'Create'} Service
        </button>
      </div>
    </form>
  );
};

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showSellModal, setShowSellModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [sellingService, setSellingService] = useState(null);
  const [isAdvancedSell, setIsAdvancedSell] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await servicesAPI.getServices();
      setServices(response.data);
    } catch (error) {
      toast.error(t('failedToFetchServices'));
    } finally {
      setLoading(false);
    }
  };

  const handleSell = async (saleData) => {
    try {
      await serviceSalesAPI.createSale(saleData);
      toast.success(t('serviceSoldSuccess'));
      setShowSellModal(false);
      setSellingService(null);
    } catch (error) {
      toast.error(error.response?.data?.message || t('saleFailed'));
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingService) {
        await servicesAPI.updateService(editingService._id, formData);
        toast.success(t('serviceUpdatedSuccess'));
      } else {
        await servicesAPI.createService(formData);
        toast.success(t('serviceCreatedSuccess'));
      }
      setShowModal(false);
      setEditingService(null);
      fetchServices();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setShowModal(true);
  };

  const handleDelete = async (service) => {
    if (window.confirm(t('confirmDeleteService'))) {
      try {
        await servicesAPI.deleteService(service._id);
        toast.success(t('serviceDeletedSuccess'));
        fetchServices();
      } catch (error) {
        toast.error(t('failedToDeleteService'));
      }
    }
  };

  const columns = [
    {
      key: 'name',
      header: t('serviceName'),
      accessor: 'name'
    },
    {
      key: 'category',
      header: t('category'),
      accessor: 'category',
      render: (service) => service.category ? service.category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'N/A'
    },
    {
      key: 'price',
      header: t('price'),
      accessor: 'price',
      render: (service) => {
        if (service.maxPrice && service.maxPrice !== service.price) {
          return `৳${service.price} - ৳${service.maxPrice}`;
        }
        return `৳${service.price}`;
      }
    },
    {
      key: 'unit',
      header: t('unit'),
      accessor: 'unit',
      render: (service) => service.unit ? service.unit.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'N/A'
    },
    {
      key: 'notes',
      header: t('notes'),
      accessor: 'notes',
      render: (service) => (
        <div className="max-w-xs truncate" title={service.notes}>
          {service.notes || 'N/A'}
        </div>
      )
    },
    {
      key: 'status',
      header: t('status'),
      accessor: 'isActive',
      render: (service) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          service.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {service.isActive ? t('active') : t('inactive')}
        </span>
      )
    },
    {
      key: 'actions',
      header: t('actions'),
      render: (service) => (
        <div className="flex space-x-2">
          <button
            onClick={() => {
              setSellingService(service);
              setIsAdvancedSell(false);
              setShowSellModal(true);
            }}
            className="px-2 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700"
            title={t('quickSell')}
          >
            <DollarSign className="h-3 w-3" />
          </button>
          <button
            onClick={() => {
              setSellingService(service);
              setIsAdvancedSell(true);
              setShowSellModal(true);
            }}
            className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
            title={t('advancedSell')}
          >
            <CreditCard className="h-3 w-3" />
          </button>
        </div>
      )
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
          <h1 className="text-2xl font-semibold text-gray-900">{t('services')}</h1>
          <p className="mt-1 text-sm text-gray-600">{t('manageServices')}</p>
        </div>
        <div className="flex space-x-2 mt-4 sm:mt-0">
          <button
            onClick={() => window.location.href = '/service-sales-report'}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
          >
            <span>{t('salesReport')}</span>
          </button>
          <button
            onClick={() => {
              setEditingService(null);
              setShowModal(true);
            }}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>{t('addService')}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <ShoppingCart className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{t('totalServices')}</p>
              <p className="text-2xl font-semibold text-gray-900">{services.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-semibold">A</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{t('activeServices')}</p>
              <p className="text-2xl font-semibold text-gray-900">
                {services.filter(s => s.isActive).length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 font-semibold">C</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{t('categories')}</p>
              <p className="text-2xl font-semibold text-gray-900">
                {new Set(services.map(s => s.category)).size}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
              <span className="text-yellow-600 font-semibold">৳</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{t('avgPrice')}</p>
              <p className="text-2xl font-semibold text-gray-900">
                ৳{services.length > 0 ? Math.round(services.reduce((sum, s) => sum + parseFloat(s.price || 0), 0) / services.length) : 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <DataTable
          data={services}
          columns={columns}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingService(null);
        }}
        title={editingService ? t('editService') : t('addNewService')}
        size="lg"
      >
        <ServiceForm
          service={editingService}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowModal(false);
            setEditingService(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={showSellModal}
        onClose={() => {
          setShowSellModal(false);
          setSellingService(null);
        }}
        title={`${isAdvancedSell ? t('advanced') : t('quick')} ${t('sell')} - ${sellingService?.name}`}
        size="lg"
      >
        <SellServiceForm
          service={sellingService}
          onSubmit={handleSell}
          onCancel={() => {
            setShowSellModal(false);
            setSellingService(null);
          }}
          isAdvanced={isAdvancedSell}
        />
      </Modal>
    </div>
  );
};

export default Services;
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Download,
  Calendar,
  DollarSign,
  FileText,
  X,
  Eye,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { useCRMData } from '../hooks/useCRMData';
import Layout from '../components/Layout';

// Modal para agregar/editar factura
const InvoiceModal = ({ isOpen, onClose, invoice = null, onSave, clients }) => {
  const [formData, setFormData] = useState({
    client_id: invoice?.client_id || '',
    amount: invoice?.amount || '',
    tax: invoice?.tax || '',
    description: invoice?.description || '',
    due_date: invoice?.due_date ? invoice.due_date.split('T')[0] : '',
    status: invoice?.status || 'pending'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const total = parseFloat(formData.amount) + parseFloat(formData.tax || 0);
    
    const invoiceData = {
      ...formData,
      client_id: parseInt(formData.client_id),
      amount: parseFloat(formData.amount),
      tax: parseFloat(formData.tax || 0),
      total: total,
      due_date: new Date(formData.due_date).toISOString()
    };
    
    onSave(invoiceData);
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                {invoice ? 'Editar Factura' : 'Nueva Factura'}
              </h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="form-label">Cliente</label>
                <select
                  name="client_id"
                  value={formData.client_id}
                  onChange={handleChange}
                  className="form-input"
                  required
                >
                  <option value="">Seleccionar cliente</option>
                  {clients.map(client => (
                    <option key={client.id} value={client.id}>
                      {client.name} - {client.company}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label">Descripción</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="form-input"
                  rows="3"
                  required
                />
              </div>

              <div>
                <label className="form-label">Importe (sin impuestos)</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  className="form-input"
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="form-label">Impuestos</label>
                <input
                  type="number"
                  name="tax"
                  value={formData.tax}
                  onChange={handleChange}
                  className="form-input"
                  step="0.01"
                  min="0"
                />
              </div>

              <div>
                <label className="form-label">Fecha de vencimiento</label>
                <input
                  type="date"
                  name="due_date"
                  value={formData.due_date}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div>
                <label className="form-label">Estado</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="pending">Pendiente</option>
                  <option value="paid">Pagada</option>
                  <option value="overdue">Vencida</option>
                </select>
              </div>

              {formData.amount && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>€{parseFloat(formData.amount || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Impuestos:</span>
                    <span>€{parseFloat(formData.tax || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold border-t pt-2 mt-2">
                    <span>Total:</span>
                    <span>€{(parseFloat(formData.amount || 0) + parseFloat(formData.tax || 0)).toFixed(2)}</span>
                  </div>
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  {invoice ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Componente para mostrar el estado de la factura
const StatusBadge = ({ status }) => {
  const statusConfig = {
    paid: { 
      label: 'Pagada', 
      class: 'bg-green-100 text-green-800',
      icon: CheckCircle
    },
    pending: { 
      label: 'Pendiente', 
      class: 'bg-yellow-100 text-yellow-800',
      icon: Clock
    },
    overdue: { 
      label: 'Vencida', 
      class: 'bg-red-100 text-red-800',
      icon: AlertTriangle
    }
  };
  
  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;
  
  return (
    <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${config.class}`}>
      <Icon size={12} className="mr-1" />
      {config.label}
    </span>
  );
};

// Componente de fila de factura para la tabla
const InvoiceRow = ({ invoice, client, onEdit, onDelete, index }) => (
  <motion.tr
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05 }}
    className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
  >
    <td className="py-4 px-4">
      <div className="flex items-center">
        <FileText size={16} className="text-gray-400 mr-3" />
        <div>
          <span className="text-sm font-medium text-gray-900">
            {invoice.invoice_number}
          </span>
          <p className="text-xs text-gray-500">
            {new Date(invoice.date).toLocaleDateString('es-ES')}
          </p>
        </div>
      </div>
    </td>
    
    <td className="py-4 px-4">
      <div>
        <span className="text-sm font-medium text-gray-900">
          {client?.name || 'Cliente no encontrado'}
        </span>
        <p className="text-xs text-gray-500">
          {client?.company}
        </p>
      </div>
    </td>
    
    <td className="py-4 px-4">
      <span className="text-sm text-gray-600 truncate max-w-xs block">
        {invoice.description}
      </span>
    </td>
    
    <td className="py-4 px-4">
      <span className="text-sm font-medium text-gray-900">
        €{invoice.total.toLocaleString()}
      </span>
    </td>
    
    <td className="py-4 px-4">
      <span className="text-sm text-gray-600">
        {new Date(invoice.due_date).toLocaleDateString('es-ES')}
      </span>
    </td>
    
    <td className="py-4 px-4">
      <StatusBadge status={invoice.status} />
    </td>
    
    <td className="py-4 px-4">
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onEdit(invoice)}
          className="p-2 text-gray-400 hover:text-primary-600 transition-colors duration-200"
          title="Editar"
        >
          <Edit size={16} />
        </button>
        <button
          className="p-2 text-gray-400 hover:text-blue-600 transition-colors duration-200"
          title="Ver detalles"
        >
          <Eye size={16} />
        </button>
        <button
          className="p-2 text-gray-400 hover:text-green-600 transition-colors duration-200"
          title="Descargar PDF"
        >
          <Download size={16} />
        </button>
        <button
          onClick={() => onDelete(invoice.id)}
          className="p-2 text-gray-400 hover:text-red-600 transition-colors duration-200"
          title="Eliminar"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </td>
  </motion.tr>
);

// Componente principal de Facturas
const Invoices = () => {
  const { data, addInvoice, updateInvoice, deleteInvoice, searchInvoices } = useCRMData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);

  const { clients, invoices } = data;

  // Obtener facturas filtradas
  const filteredInvoices = searchInvoices(searchTerm, statusFilter);

  // Estadísticas
  const totalInvoices = invoices.length;
  const paidInvoices = invoices.filter(i => i.status === 'paid').length;
  const pendingInvoices = invoices.filter(i => i.status === 'pending').length;
  const overdueInvoices = invoices.filter(i => i.status === 'overdue').length;

  const totalRevenue = invoices
    .filter(i => i.status === 'paid')
    .reduce((sum, invoice) => sum + invoice.total, 0);

  const pendingRevenue = invoices
    .filter(i => i.status === 'pending')
    .reduce((sum, invoice) => sum + invoice.total, 0);

  const handleSaveInvoice = (invoiceData) => {
    if (editingInvoice) {
      updateInvoice(editingInvoice.id, invoiceData);
    } else {
      addInvoice(invoiceData);
    }
    setEditingInvoice(null);
  };

  const handleEditInvoice = (invoice) => {
    setEditingInvoice(invoice);
    setIsModalOpen(true);
  };

  const handleDeleteInvoice = (invoiceId) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta factura?')) {
      deleteInvoice(invoiceId);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingInvoice(null);
  };

  const getClientById = (clientId) => {
    return clients.find(client => client.id === clientId);
  };

  return (
    <Layout currentPage="invoices">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Facturas</h1>
            <p className="text-gray-600 mt-1">
              Gestiona tu facturación ({filteredInvoices.length} facturas)
            </p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center mt-4 sm:mt-0"
          >
            <Plus size={20} className="mr-2" />
            Nueva Factura
          </motion.button>
        </motion.div>

        {/* Estadísticas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <div className="card text-center">
            <FileText size={24} className="text-gray-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Total Facturas</p>
            <p className="text-2xl font-bold text-gray-900">{totalInvoices}</p>
          </div>
          
          <div className="card text-center">
            <CheckCircle size={24} className="text-green-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Pagadas</p>
            <p className="text-2xl font-bold text-green-600">{paidInvoices}</p>
          </div>
          
          <div className="card text-center">
            <Clock size={24} className="text-yellow-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Pendientes</p>
            <p className="text-2xl font-bold text-yellow-600">{pendingInvoices}</p>
          </div>
          
          <div className="card text-center">
            <AlertTriangle size={24} className="text-red-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Vencidas</p>
            <p className="text-2xl font-bold text-red-600">{overdueInvoices}</p>
          </div>
        </motion.div>

        {/* Resumen de ingresos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Ingresos Cobrados</p>
                <p className="text-3xl font-bold text-green-600">
                  €{totalRevenue.toLocaleString()}
                </p>
              </div>
              <DollarSign size={32} className="text-green-500" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pendientes de Cobro</p>
                <p className="text-3xl font-bold text-yellow-600">
                  €{pendingRevenue.toLocaleString()}
                </p>
              </div>
              <Clock size={32} className="text-yellow-500" />
            </div>
          </div>
        </motion.div>

        {/* Filtros y búsqueda */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
            {/* Barra de búsqueda */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar facturas por número, descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
            </div>

            {/* Filtro por estado */}
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                <option value="all">Todos los estados</option>
                <option value="paid">Pagadas</option>
                <option value="pending">Pendientes</option>
                <option value="overdue">Vencidas</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Tabla de facturas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="card overflow-hidden"
        >
          {filteredInvoices.length === 0 ? (
            <div className="text-center py-12">
              <FileText size={48} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No se encontraron facturas
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || statusFilter !== 'all'
                  ? 'Prueba ajustando los filtros de búsqueda'
                  : 'Comienza creando tu primera factura'}
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn-primary"
                >
                  Crear Factura
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Factura
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Cliente
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Descripción
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Total
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Vencimiento
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Estado
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInvoices.map((invoice, index) => (
                    <InvoiceRow
                      key={invoice.id}
                      invoice={invoice}
                      client={getClientById(invoice.client_id)}
                      onEdit={handleEditInvoice}
                      onDelete={handleDeleteInvoice}
                      index={index}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Modal para agregar/editar factura */}
        <InvoiceModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          invoice={editingInvoice}
          onSave={handleSaveInvoice}
          clients={clients}
        />
      </div>
    </Layout>
  );
};

export default Invoices;

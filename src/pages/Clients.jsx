import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Mail, 
  Phone, 
  Building,
  MapPin,
  Calendar,
  DollarSign,
  FileText,
  X
} from 'lucide-react';
import { useCRMData } from '../hooks/useCRMData';
import Layout from '../components/Layout';

// Modal para agregar/editar cliente
const ClientModal = ({ isOpen, onClose, client = null, onSave }) => {
  const [formData, setFormData] = useState({
    name: client?.name || '',
    email: client?.email || '',
    phone: client?.phone || '',
    company: client?.company || '',
    address: client?.address || '',
    status: client?.status || 'prospect'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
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
                {client ? 'Editar Cliente' : 'Nuevo Cliente'}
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
                <label className="form-label">Nombre completo</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div>
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div>
                <label className="form-label">Teléfono</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Empresa</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Dirección</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-input"
                  rows="3"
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
                  <option value="prospect">Prospecto</option>
                  <option value="active">Activo</option>
                  <option value="inactive">Inactivo</option>
                </select>
              </div>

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
                  {client ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Componente para mostrar el estado del cliente
const StatusBadge = ({ status }) => {
  const statusConfig = {
    active: { label: 'Activo', class: 'bg-green-100 text-green-800' },
    inactive: { label: 'Inactivo', class: 'bg-gray-100 text-gray-800' },
    prospect: { label: 'Prospecto', class: 'bg-blue-100 text-blue-800' }
  };
  
  const config = statusConfig[status] || statusConfig.prospect;
  
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${config.class}`}>
      {config.label}
    </span>
  );
};

// Tarjeta de cliente para vista de grid
const ClientCard = ({ client, onEdit, onDelete }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    whileHover={{ scale: 1.02 }}
    className="card hover:shadow-md transition-shadow duration-200"
  >
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
          <span className="text-primary-600 font-semibold text-lg">
            {client.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{client.name}</h3>
          <p className="text-sm text-gray-600">{client.company}</p>
        </div>
      </div>
      <StatusBadge status={client.status} />
    </div>

    <div className="space-y-2 mb-4">
      <div className="flex items-center text-sm text-gray-600">
        <Mail size={14} className="mr-2" />
        <span>{client.email}</span>
      </div>
      {client.phone && (
        <div className="flex items-center text-sm text-gray-600">
          <Phone size={14} className="mr-2" />
          <span>{client.phone}</span>
        </div>
      )}
      {client.address && (
        <div className="flex items-center text-sm text-gray-600">
          <MapPin size={14} className="mr-2" />
          <span className="truncate">{client.address}</span>
        </div>
      )}
    </div>

    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
      <div className="flex space-x-4 text-sm">
        <div className="flex items-center text-gray-600">
          <FileText size={14} className="mr-1" />
          <span>{client.total_invoices}</span>
        </div>
        <div className="flex items-center text-green-600">
          <DollarSign size={14} className="mr-1" />
          <span>€{client.total_amount.toLocaleString()}</span>
        </div>
      </div>
      
      <div className="flex space-x-2">
        <button
          onClick={() => onEdit(client)}
          className="p-2 text-gray-400 hover:text-primary-600 transition-colors duration-200"
        >
          <Edit size={16} />
        </button>
        <button
          onClick={() => onDelete(client.id)}
          className="p-2 text-gray-400 hover:text-red-600 transition-colors duration-200"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  </motion.div>
);

// Componente principal de Clientes
const Clients = () => {
  const { data, loading, error, addClient, updateClient, deleteClient, searchClients } = useCRMData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);

  // Debug: log para verificar los datos
  console.log('Clients component - data:', data);
  console.log('Clients component - loading:', loading);
  console.log('Clients component - error:', error);

  // Mostrar estado de carga
  if (loading) {
    return (
      <Layout currentPage="clients">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  // Mostrar estado de error
  if (error) {
    return (
      <Layout currentPage="clients">
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">Error: {error}</div>
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Recargar página
          </button>
        </div>
      </Layout>
    );
  }

  // Obtener clientes filtrados
  const filteredClients = searchClients(searchTerm, statusFilter);
  console.log('Clients component - filteredClients:', filteredClients);

  const handleSaveClient = (clientData) => {
    if (editingClient) {
      updateClient(editingClient.id, clientData);
    } else {
      addClient(clientData);
    }
    setEditingClient(null);
  };

  const handleEditClient = (client) => {
    setEditingClient(client);
    setIsModalOpen(true);
  };

  const handleDeleteClient = (clientId) => {
    if (confirm('¿Estás seguro de que quieres eliminar este cliente?')) {
      deleteClient(clientId);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingClient(null);
  };

  return (
    <Layout currentPage="clients">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
            <p className="text-gray-600 mt-1">
              Gestiona tu base de clientes ({filteredClients.length} clientes)
            </p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center mt-4 sm:mt-0"
          >
            <Plus size={20} className="mr-2" />
            Nuevo Cliente
          </motion.button>
        </motion.div>

        {/* Filtros y búsqueda */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
            {/* Barra de búsqueda */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar clientes por nombre, email o empresa..."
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
                <option value="active">Activos</option>
                <option value="prospect">Prospectos</option>
                <option value="inactive">Inactivos</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Lista de clientes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {filteredClients.length === 0 ? (
            <div className="card text-center py-12">
              <Users size={48} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No se encontraron clientes
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || statusFilter !== 'all'
                  ? 'Prueba ajustando los filtros de búsqueda'
                  : 'Comienza agregando tu primer cliente'}
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn-primary"
                >
                  Agregar Cliente
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredClients.map((client) => (
                  <ClientCard
                    key={client.id}
                    client={client}
                    onEdit={handleEditClient}
                    onDelete={handleDeleteClient}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        {/* Modal para agregar/editar cliente */}
        <ClientModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          client={editingClient}
          onSave={handleSaveClient}
        />
      </div>
    </Layout>
  );
};

export default Clients;

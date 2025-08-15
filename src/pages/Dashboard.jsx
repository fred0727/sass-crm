import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  FileText, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  Eye,
  Calendar
} from 'lucide-react';
import { useCRMData } from '../hooks/useCRMData';
import Layout from '../components/Layout';

// Componente para las tarjetas de estadísticas del dashboard
const StatCard = ({ title, value, icon: Icon, color, subtitle, trend }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="card"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className={`text-3xl font-bold ${color}`}>{value}</p>
        {subtitle && (
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        )}
        {trend && (
          <div className="flex items-center mt-2">
            <TrendingUp size={16} className="text-green-500 mr-1" />
            <span className="text-sm text-green-600">{trend}</span>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-full ${color.replace('text-', 'bg-').replace('-600', '-100')}`}>
        <Icon size={24} className={color} />
      </div>
    </div>
  </motion.div>
);

// Componente para la tabla de facturas recientes
const RecentInvoicesTable = ({ invoices, clients }) => {
  const getClientName = (clientId) => {
    const client = clients.find(c => c.id === clientId);
    return client ? client.name : 'Cliente no encontrado';
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      paid: { label: 'Pagada', class: 'bg-green-100 text-green-800' },
      pending: { label: 'Pendiente', class: 'bg-yellow-100 text-yellow-800' },
      overdue: { label: 'Vencida', class: 'bg-red-100 text-red-800' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${config.class}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Facturas Recientes</h3>
        <a 
          href="#/invoices" 
          className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
        >
          Ver todas
          <Eye size={16} className="ml-1" />
        </a>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Factura</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Cliente</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Total</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Estado</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {invoices.slice(0, 5).map((invoice, index) => (
              <motion.tr
                key={invoice.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="py-3 px-2">
                  <span className="text-sm font-medium text-gray-900">
                    {invoice.invoice_number}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <span className="text-sm text-gray-700">
                    {getClientName(invoice.client_id)}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <span className="text-sm font-medium text-gray-900">
                    €{invoice.total.toLocaleString()}
                  </span>
                </td>
                <td className="py-3 px-2">
                  {getStatusBadge(invoice.status)}
                </td>
                <td className="py-3 px-2">
                  <span className="text-sm text-gray-700">
                    {new Date(invoice.date).toLocaleDateString('es-ES')}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Componente para la lista de clientes recientes
const RecentClients = ({ clients }) => (
  <div className="card">
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-lg font-semibold text-gray-900">Clientes Recientes</h3>
      <a 
        href="#/clients" 
        className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
      >
        Ver todos
        <Eye size={16} className="ml-1" />
      </a>
    </div>
    
    <div className="space-y-4">
      {clients.slice(0, 5).map((client, index) => (
        <motion.div
          key={client.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary-600 font-medium text-sm">
                {client.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{client.name}</p>
              <p className="text-xs text-gray-500">{client.company}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">
              €{client.total_amount.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">
              {client.total_invoices} facturas
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

// Componente principal del Dashboard
const Dashboard = () => {
  const { data, loading } = useCRMData();

  if (loading) {
    return (
      <Layout currentPage="dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  const { clients, invoices, dashboardStats } = data;

  // Calcular estadísticas dinámicas
  const totalClients = clients.length;
  const activeClients = clients.filter(c => c.status === 'active').length;
  const totalInvoices = invoices.length;
  const pendingInvoices = invoices.filter(i => i.status === 'pending').length;
  const overdueInvoices = invoices.filter(i => i.status === 'overdue').length;
  
  const totalRevenue = invoices
    .filter(i => i.status === 'paid')
    .reduce((sum, invoice) => sum + invoice.total, 0);
    
  const pendingRevenue = invoices
    .filter(i => i.status === 'pending')
    .reduce((sum, invoice) => sum + invoice.total, 0);

  return (
    <Layout currentPage="dashboard">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">
              Bienvenido de vuelta, aquí tienes un resumen de tu CRM
            </p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Calendar size={16} />
            <span>{new Date().toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
          </div>
        </motion.div>

        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Clientes"
            value={totalClients}
            icon={Users}
            color="text-blue-600"
            subtitle={`${activeClients} activos`}
          />
          <StatCard
            title="Facturas Totales"
            value={totalInvoices}
            icon={FileText}
            color="text-green-600"
            subtitle={`${pendingInvoices} pendientes`}
          />
          <StatCard
            title="Ingresos Totales"
            value={`€${totalRevenue.toLocaleString()}`}
            icon={DollarSign}
            color="text-emerald-600"
            trend="+12% este mes"
          />
          <StatCard
            title="Facturas Vencidas"
            value={overdueInvoices}
            icon={AlertTriangle}
            color="text-red-600"
            subtitle="Requieren atención"
          />
        </div>

        {/* Gráficos y tablas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Facturas recientes - ocupa 2 columnas */}
          <div className="lg:col-span-2">
            <RecentInvoicesTable invoices={invoices} clients={clients} />
          </div>
          
          {/* Clientes recientes - ocupa 1 columna */}
          <div>
            <RecentClients clients={clients} />
          </div>
        </div>

        {/* Métricas adicionales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card text-center"
          >
            <Clock size={32} className="text-yellow-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Pendientes de Pago</h3>
            <p className="text-2xl font-bold text-yellow-600">
              €{pendingRevenue.toLocaleString()}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              {pendingInvoices} facturas pendientes
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card text-center"
          >
            <TrendingUp size={32} className="text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Crecimiento</h3>
            <p className="text-2xl font-bold text-green-600">+15%</p>
            <p className="text-sm text-gray-500 mt-2">
              Respecto al mes anterior
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card text-center"
          >
            <Users size={32} className="text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Tasa de Conversión</h3>
            <p className="text-2xl font-bold text-blue-600">78%</p>
            <p className="text-sm text-gray-500 mt-2">
              Prospectos a clientes
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;

import { useState, useEffect } from 'react';

// Hook personalizado para manejar los datos del CRM
export const useCRMData = () => {
  const [data, setData] = useState({
    clients: [],
    invoices: [],
    dashboardStats: {},
    users: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar datos iniciales desde data.json
  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('useCRMData - Cargando datos...');
        const response = await fetch('/data.json');
        console.log('useCRMData - Response status:', response.status);
        const jsonData = await response.json();
        console.log('useCRMData - Datos cargados:', jsonData);
        
        setData({
          clients: jsonData.clients || [],
          invoices: jsonData.invoices || [],
          dashboardStats: jsonData.dashboard_stats || {},
          users: jsonData.users || []
        });
        console.log('useCRMData - Estado actualizado con datos');
      } catch (err) {
        console.error('useCRMData - Error loading data:', err);
        setError('Error al cargar los datos');
      } finally {
        setLoading(false);
        console.log('useCRMData - Loading finalizado');
      }
    };

    loadData();
  }, []);

  // Funciones para manejar clientes
  const addClient = (newClient) => {
    const client = {
      ...newClient,
      id: Math.max(...data.clients.map(c => c.id), 0) + 1,
      created_at: new Date().toISOString(),
      total_invoices: 0,
      total_amount: 0
    };
    
    setData(prev => ({
      ...prev,
      clients: [...prev.clients, client]
    }));
    
    return client;
  };

  const updateClient = (id, updatedClient) => {
    setData(prev => ({
      ...prev,
      clients: prev.clients.map(client =>
        client.id === id ? { ...client, ...updatedClient } : client
      )
    }));
  };

  const deleteClient = (id) => {
    setData(prev => ({
      ...prev,
      clients: prev.clients.filter(client => client.id !== id)
    }));
  };

  // Funciones para manejar facturas
  const addInvoice = (newInvoice) => {
    const invoice = {
      ...newInvoice,
      id: Math.max(...data.invoices.map(i => i.id), 0) + 1,
      date: new Date().toISOString(),
      invoice_number: `INV-${new Date().getFullYear()}-${String(Math.max(...data.invoices.map(i => i.id), 0) + 1).padStart(3, '0')}`
    };
    
    setData(prev => ({
      ...prev,
      invoices: [...prev.invoices, invoice]
    }));
    
    return invoice;
  };

  const updateInvoice = (id, updatedInvoice) => {
    setData(prev => ({
      ...prev,
      invoices: prev.invoices.map(invoice =>
        invoice.id === id ? { ...invoice, ...updatedInvoice } : invoice
      )
    }));
  };

  const deleteInvoice = (id) => {
    setData(prev => ({
      ...prev,
      invoices: prev.invoices.filter(invoice => invoice.id !== id)
    }));
  };

  // Función para filtrar clientes
  const searchClients = (searchTerm, statusFilter = 'all') => {
    let filtered = data.clients || [];

    if (searchTerm) {
      filtered = filtered.filter(client =>
        client.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.company?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(client => client.status === statusFilter);
    }

    return filtered;
  };

  // Función para filtrar facturas
  const searchInvoices = (searchTerm, statusFilter = 'all') => {
    let filtered = data.invoices || [];

    if (searchTerm) {
      filtered = filtered.filter(invoice =>
        invoice.invoice_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(invoice => invoice.status === statusFilter);
    }

    return filtered;
  };

  // Obtener cliente por ID
  const getClientById = (id) => {
    return data.clients.find(client => client.id === parseInt(id));
  };

  // Obtener facturas de un cliente
  const getClientInvoices = (clientId) => {
    return data.invoices.filter(invoice => invoice.client_id === parseInt(clientId));
  };

  return {
    data,
    loading,
    error,
    // Funciones de clientes
    addClient,
    updateClient,
    deleteClient,
    searchClients,
    getClientById,
    getClientInvoices,
    // Funciones de facturas
    addInvoice,
    updateInvoice,
    deleteInvoice,
    searchInvoices
  };
};

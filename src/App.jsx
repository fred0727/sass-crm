import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Invoices from './pages/Invoices';

// Componente para manejar el routing simple
const AppRouter = () => {
  const { isAuthenticated, loading } = useAuth();
  const [currentHash, setCurrentHash] = React.useState(
    window.location.hash.slice(1) || '/'
  );
  
  // Escuchar cambios en el hash
  React.useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash.slice(1) || '/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  // Routing simple basado en hash
  switch (currentHash) {
    case '/':
      return <Dashboard />;
    case '/clients':
      return <Clients />;
    case '/invoices':
      return <Invoices />;
    default:
      return <Dashboard />;
  }
};

// Componente principal de la aplicación
function App() {
  return (
    <AuthProvider>
      <div className="App">
        <AppRouter />
      </div>
    </AuthProvider>
  );
}

export default App;

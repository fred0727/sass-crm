# CRM SaaS - Sistema de Gestión de Clientes

Un sistema CRM completo desarrollado con React + Vite + TailwindCSS que permite gestionar clientes, facturas y obtener estadísticas en tiempo real.

## ✨ Características

- 🔐 **Sistema de autenticación** (simulado con datos locales)
- 📊 **Dashboard interactivo** con estadísticas y métricas
- 👥 **Gestión de clientes** con búsqueda y filtros
- 🧾 **Módulo de facturación** con estados (Pendiente, Pagada, Vencida)
- 📱 **Diseño responsive** con TailwindCSS
- ⚡ **Animaciones suaves** con Framer Motion
- 🗄️ **Base de datos simulada** con archivo JSON
- 🎨 **Interfaz moderna** y fácil de usar

## 🚀 Tecnologías Utilizadas

- **Frontend**: React 18, Vite
- **Estilos**: TailwindCSS
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Base de datos**: JSON (simulada)
- **Estado**: React Context + Hooks personalizados

## 📦 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de instalación

1. **Clona o descarga el proyecto**
   ```bash
   # Si tienes git
   git clone <url-del-repositorio>
   cd crm-laravel
   
   # O simplemente descarga y extrae el proyecto
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador**
   - Ve a `http://localhost:5173`
   - La aplicación debería cargar automáticamente

## 🔑 Credenciales de Acceso

El sistema incluye usuarios de prueba:

- **Administrador**: 
  - Email: `admin@crm.com`
  - Contraseña: `admin123`

- **Usuario Demo**: 
  - Email: `demo@crm.com`
  - Contraseña: `demo123`

## 📁 Estructura del Proyecto

```
crm-laravel/
├── public/
│   └── data.json              # Base de datos simulada
├── src/
│   ├── components/            # Componentes reutilizables
│   │   ├── Layout.jsx         # Layout principal con sidebar
│   │   └── Login.jsx          # Componente de login
│   ├── contexts/              # Context providers
│   │   └── AuthContext.jsx    # Manejo de autenticación
│   ├── hooks/                 # Hooks personalizados
│   │   └── useCRMData.js      # Hook para gestión de datos
│   ├── pages/                 # Páginas principales
│   │   ├── Dashboard.jsx      # Panel principal
│   │   ├── Clients.jsx        # Gestión de clientes
│   │   └── Invoices.jsx       # Gestión de facturas
│   ├── App.jsx                # Componente principal
│   ├── index.css              # Estilos globales
│   └── main.jsx               # Punto de entrada
├── package.json               # Dependencias y scripts
├── tailwind.config.js         # Configuración de TailwindCSS
└── README.md                  # Este archivo
```

## 🎯 Funcionalidades Principales

### Dashboard
- Estadísticas generales (clientes, facturas, ingresos)
- Gráficos de crecimiento
- Lista de facturas recientes
- Lista de clientes recientes

### Gestión de Clientes
- ➕ Agregar nuevos clientes
- ✏️ Editar información existente
- 🗑️ Eliminar clientes
- 🔍 Búsqueda por nombre, email o empresa
- 🔽 Filtros por estado (Activo, Inactivo, Prospecto)
- 📊 Vista de tarjetas con información resumida

### Gestión de Facturas
- ➕ Crear nuevas facturas
- ✏️ Editar facturas existentes
- 🗑️ Eliminar facturas
- 🔍 Búsqueda por número o descripción
- 🔽 Filtros por estado (Pagada, Pendiente, Vencida)
- 📊 Estadísticas de ingresos
- 📄 Vista de tabla detallada

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Construcción
npm run build        # Construye para producción
npm run preview      # Vista previa del build

# Linting
npm run lint         # Ejecuta ESLint
```

## 🚀 Despliegue en Netlify

### Opción 1: Despliegue automático desde Git

1. **Sube tu código a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <tu-repositorio>
   git push -u origin main
   ```

2. **Conecta con Netlify**
   - Ve a [netlify.com](https://netlify.com)
   - Haz clic en "New site from Git"
   - Conecta tu repositorio de GitHub
   - Configura los ajustes de build:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Haz clic en "Deploy site"

### Opción 2: Despliegue manual

1. **Construye el proyecto**
   ```bash
   npm run build
   ```

2. **Sube la carpeta dist**
   - Ve a [netlify.com](https://netlify.com)
   - Arrastra la carpeta `dist` a la zona de despliegue
   - Tu sitio estará listo en minutos

### Configuración adicional para Netlify

Crea un archivo `netlify.toml` en la raíz del proyecto:

```toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 🔄 Conectar con Backend Real

El proyecto está preparado para conectarse fácilmente con un backend real:

### 1. API Endpoints sugeridos

```javascript
// Autenticación
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me

// Clientes
GET    /api/clients
POST   /api/clients
PUT    /api/clients/:id
DELETE /api/clients/:id
GET    /api/clients/search?q=term

// Facturas
GET    /api/invoices
POST   /api/invoices
PUT    /api/invoices/:id
DELETE /api/invoices/:id
GET    /api/invoices/search?q=term

// Dashboard
GET    /api/dashboard/stats
```

### 2. Modificar el hook useCRMData.js

Reemplaza las funciones que usan el archivo JSON local por llamadas a tu API:

```javascript
// Ejemplo para cargar datos desde API
const loadData = async () => {
  try {
    const [clientsRes, invoicesRes, statsRes] = await Promise.all([
      fetch('/api/clients'),
      fetch('/api/invoices'),
      fetch('/api/dashboard/stats')
    ]);
    
    setData({
      clients: await clientsRes.json(),
      invoices: await invoicesRes.json(),
      dashboardStats: await statsRes.json()
    });
  } catch (err) {
    setError('Error al cargar los datos');
  }
};
```

### 3. Actualizar AuthContext.jsx

Modifica la función de login para usar tu API de autenticación:

```javascript
const login = async (email, password) => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (response.ok) {
      const userData = await response.json();
      setUser(userData);
      localStorage.setItem('auth_token', userData.token);
      return { success: true };
    }
  } catch (error) {
    return { success: false, error: 'Error de conexión' };
  }
};
```

## 🛠️ Personalización

### Colores y Tema

Modifica `tailwind.config.js` para cambiar los colores principales:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        500: '#3b82f6',  // Color principal
        600: '#2563eb',
        // ... más tonos
      }
    }
  }
}
```

### Agregar Nuevos Módulos

1. Crea una nueva página en `src/pages/`
2. Añade la ruta en `src/App.jsx`
3. Actualiza el sidebar en `src/components/Layout.jsx`

## 🐛 Solución de Problemas

### Error de TailwindCSS
Si encuentras errores con TailwindCSS, asegúrate de tener la versión correcta:
```bash
npm install -D tailwindcss@3.4.4 postcss autoprefixer
```

### Problemas de Build
Verifica que todas las dependencias estén instaladas:
```bash
npm install
npm run build
```

### Datos no cargan
Verifica que el archivo `public/data.json` exista y tenga el formato correcto.

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o necesitas ayuda:

- Crea un issue en GitHub
- Revisa la documentación
- Consulta los comentarios en el código

---

**¡Gracias por usar nuestro CRM SaaS! 🚀**+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

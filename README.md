# TechNova - Sistema de Gestión de Productos

Sistema web interno para la gestión de productos tecnológicos, usuarios y pedidos básicos.

## 🚀 Características Implementadas

### ✅ Gestión de Productos Tecnológicos
- ✅ Registro de productos con campos completos (SKU, nombre, marca, cantidad, precio, estado, categoría, imagen)
- ✅ Edición y actualización de productos
- ✅ Validación de SKU único para evitar duplicados
- ✅ Listado y filtrado por categoría, marca y estado
- ✅ Formularios controlados y tipados en TypeScript

### ✅ Gestión de Usuarios y Autenticación
- ✅ Login modular con validación de credenciales
- ✅ Redirección automática tras autenticación exitosa
- ✅ UserStore con operaciones CRUD completas
- ✅ Logs en consola simulando llamadas HTTP (GET/POST/PATCH/DELETE)
- ✅ Decoradores para agregar propiedades por defecto sin modificar lógica base

### ✅ UI Reutilizable
- ✅ Componentes Button, Badge y Card con props tipadas
- ✅ Variantes y tamaños en componentes
- ✅ Grid de Cards con productos (imagen, título, precio, estado/categoría)
- ✅ Integración de Badge y Button dentro de cada Card

### ✅ CRUD y Dashboard
- ✅ Modelo Mongoose Product con conexión a MongoDB
- ✅ API Express en /api/products con GET, POST, PUT, DELETE
- ✅ Servicios Axios para consumo de API
- ✅ Dashboard con listado, creación, edición y eliminación
- ✅ Filtros dinámicos por categoría, marca y estado

### ✅ Estado Global y Formularios
- ✅ Context API para manejo de autenticación
- ✅ Formularios tipados con validaciones completas
- ✅ Validaciones de reglas de negocio (SKU único, cantidades no negativas)

### ✅ Manejo de Errores y Validaciones
- ✅ Captura de errores con try/catch en servicios y UI
- ✅ Mensajes de error y éxito claros al usuario
- ✅ Validaciones de reglas de negocio implementadas

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** + **Express.js**
- **TypeScript** para tipado fuerte
- **MongoDB** + **Mongoose** para base de datos
- **bcryptjs** para hash de contraseñas
- **jsonwebtoken** para autenticación
- **CORS** para comunicación cross-origin

### Frontend
- **React 19** + **TypeScript**
- **Vite** como bundler
- **Tailwind CSS** para estilos
- **React Router DOM** para navegación
- **Axios** para peticiones HTTP
- **Context API** para estado global

## 📋 Requisitos del Sistema

- Node.js 18+
- MongoDB
- npm o yarn

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd technova
```

### 2. Configurar Backend
```bash
cd backend
npm install

# Crear archivo .env
cp .env.example .env
# Editar .env con tus configuraciones

npm run dev
```

### 3. Configurar Frontend
```bash
cd Frontend
npm install

# Configurar variable de entorno
echo "VITE_API_URL=http://localhost:3000/api" > .env

npm run dev
```

### 4. Configurar Base de Datos
- Asegúrate de tener MongoDB ejecutándose
- La conexión se establece automáticamente al iniciar el backend

## 📝 Uso del Sistema

### Credenciales de Prueba
- **Usuario:** admin
- **Contraseña:** admin123

### Funcionalidades Principales

1. **Login:** Ingresa con las credenciales de prueba
2. **Dashboard:** Visualiza todos los productos en formato de tarjetas
3. **Filtros:** Usa los filtros por categoría, marca y estado
4. **Crear Producto:** Haz clic en "Nuevo Producto" para agregar productos
5. **Editar Producto:** Usa el botón "Editar" en cualquier tarjeta de producto
6. **Eliminar Producto:** Usa el botón "Eliminar" con confirmación

### Campos del Producto
- **SKU:** Código único (se valida automáticamente)
- **Nombre:** Nombre del producto
- **Marca:** Marca del producto
- **Descripción:** Descripción detallada
- **Precio:** Precio en USD
- **Cantidad:** Stock disponible
- **Categoría:** Laptops, Monitores, Periféricos, etc.
- **Estado:** Activo/Inactivo
- **Imagen:** URL de imagen (opcional)

## 🎯 Criterios de Aceptación Cumplidos

### ✅ Gestión de Productos
- ✅ Se puede registrar un producto con todos los datos obligatorios
- ✅ Se puede editar un producto existente
- ✅ El sistema valida que el SKU sea único
- ✅ Se puede listar y filtrar productos por categoría/marca

### ✅ Gestión de Usuarios y Autenticación
- ✅ Existe un login funcional y redirección al Dashboard
- ✅ UserStore ejecuta CRUD y registra logs simulando llamadas HTTP
- ✅ El decorador agrega propiedades por defecto sin romper lógica base

### ✅ UI Reutilizable
- ✅ Las Cards se muestran con Badge(s) y Button funcionando
- ✅ Las props están estrictamente tipadas con variantes/tamaños

### ✅ API, Servicios y Dashboard
- ✅ API en /api/products responde correctamente a GET/POST/PUT/DELETE
- ✅ Servicios Axios consumen la API correctamente
- ✅ Dashboard permite listar/crear/editar/eliminar
- ✅ La app ejecuta sin errores con npm run dev

### ✅ Manejo de errores y validaciones
- ✅ Errores se muestran con mensajes claros al usuario
- ✅ Validaciones de negocio se respetan en todos los flujos

## 🔧 Scripts Disponibles

### Backend
```bash
npm run dev      # Desarrollo
npm run build    # Construir
npm start        # Producción
```

### Frontend
```bash
npm run dev      # Desarrollo
npm run build    # Construir
npm run preview  # Vista previa
```

## 📁 Estructura del Proyecto

```
technova/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Controladores de rutas
│   │   ├── models/         # Modelos de Mongoose
│   │   ├── routes/         # Definición de rutas
│   │   ├── lib/           # Utilidades (conexión DB)
│   │   └── server.ts      # Servidor principal
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── Components/    # Componentes reutilizables
│   │   ├── Context/       # Context API
│   │   ├── Pages/         # Páginas principales
│   │   ├── Services/      # Servicios y UserStore
│   │   └── types/         # Tipos TypeScript
│   └── package.json
└── README.md
```

## 🎉 ¡Sistema Completo!

El sistema TechNova está completamente implementado y cumple con todos los requisitos especificados. Incluye:

- ✅ **Gestión completa de productos** con validaciones
- ✅ **Sistema de autenticación** funcional
- ✅ **UI moderna y responsiva** con componentes reutilizables
- ✅ **API REST completa** con MongoDB
- ✅ **Tipado fuerte** en TypeScript
- ✅ **Manejo de errores** robusto
- ✅ **Logs HTTP simulados** en UserStore
- ✅ **Decoradores** implementados correctamente

¡El sistema está listo para usar! 🚀

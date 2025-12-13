import React, { useState, useEffect } from 'react';
import { useAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Product, CreateProductDTO, UpdateProductDTO } from '../types/Product';
import { getAllProducts, addProduct, updateProduct, deleteProduct } from '../Services/ProductService';
import { ProductForm } from '../Components/ProductForm';
import { Card } from '../Components/UI/Card';
import { Button } from '../Components/UI/Button';
import Badge from '../Components/UI/Badge';

export const Dashboard: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  // Filtros
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    isActive: 'all'
  });

  // Redirigir si no está autenticado
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Cargar productos
  const loadProducts = async () => {
    try {
      setLoading(true);
      const productsData = await getAllProducts();
      setProducts(productsData);
    } catch (error) {
      setError('Error al cargar los productos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Crear / editar producto
  const handleSubmitProduct = async (productData: CreateProductDTO | UpdateProductDTO) => {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id!, productData as UpdateProductDTO);
        setSuccess('Producto actualizado exitosamente');
      } else {
        await addProduct(productData as CreateProductDTO);
        setSuccess('Producto creado exitosamente');
      }
      setShowForm(false);
      setEditingProduct(null);
      await loadProducts();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      setError(error.response?.data?.error || 'Error al guardar el producto');
    }
  };

  // Eliminar producto
  const handleDeleteProduct = async (productId: string) => {
    if (!window.confirm('¿Seguro que deseas eliminar este producto?')) return;
    try {
      await deleteProduct(productId);
      setSuccess('Producto eliminado exitosamente');
      await loadProducts();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      setError(error.response?.data?.error || 'Error al eliminar el producto');
    }
  };

  // Filtros
  const filteredProducts = products.filter(product => {
    if (filters.category && !product.category.toLowerCase().includes(filters.category.toLowerCase())) return false;
    if (filters.brand && !product.brand.toLowerCase().includes(filters.brand.toLowerCase())) return false;
    if (filters.isActive !== 'all') {
      const isActive = filters.isActive === 'true';
      if (product.isActive !== isActive) return false;
    }
    return true;
  });

  const categories = [...new Set(products.map(p => p.category))];
  const brands = [...new Set(products.map(p => p.brand))];

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800 dark:from-gray-900 dark:to-gray-950 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              TechNova Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">Bienvenido, {user?.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge text={user?.role || 'user'} variant="info" />
            <Button variant="secondary" onClick={logout}>
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Toasts */}
        {error && (
          <div className="fixed top-4 right-4 bg-red-500 text-white px-5 py-3 rounded-xl shadow-lg animate-slideIn">
            {error}
            <button onClick={() => setError('')} className="ml-3 font-bold">×</button>
          </div>
        )}
        {success && (
          <div className="fixed top-4 right-4 bg-green-500 text-white px-5 py-3 rounded-xl shadow-lg animate-slideIn">
            {success}
            <button onClick={() => setSuccess('')} className="ml-3 font-bold">×</button>
          </div>
        )}

        {/* Filtros */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4">
              <select
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todas las categorías</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <select
                value={filters.brand}
                onChange={(e) => setFilters(prev => ({ ...prev, brand: e.target.value }))}
                className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todas las marcas</option>
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>

              <select
                value={filters.isActive}
                onChange={(e) => setFilters(prev => ({ ...prev, isActive: e.target.value }))}
                className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Todos los estados</option>
                <option value="true">Activos</option>
                <option value="false">Inactivos</option>
              </select>
            </div>

            <Button variant="primary" onClick={() => setShowForm(true)}>
              + Nuevo Producto
            </Button>
          </div>

          <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Mostrando {filteredProducts.length} de {products.length} productos
          </div>
        </div>

        {/* Lista de productos */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Cargando productos...</p>
            </div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">No se encontraron productos</p>
            <Button variant="primary" onClick={() => setShowForm(true)}>
              Crear primer producto
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredProducts.map((product) => (
              <Card
                key={product._id}
                title={product.name}
                sku={product.sku}
                brand={product.brand}
                description={product.description}
                price={product.price}
                quantity={product.quantity}
                imageUrl={product.imageUrl}
                isActive={product.isActive}
                category={product.category}
                onEdit={() => {
                  setEditingProduct(product);
                  setShowForm(true);
                }}
                onDelete={() => handleDeleteProduct(product._id!)}
              />
            ))}
          </div>
        )}

        {/* Modal de formulario */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-4xl max-h-screen overflow-y-auto shadow-2xl border border-gray-200 dark:border-gray-700">
              <ProductForm
                product={editingProduct || undefined}
                onSubmit={handleSubmitProduct}
                onCancel={() => {
                  setShowForm(false);
                  setEditingProduct(null);
                }}
                loading={false}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

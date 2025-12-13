import ProductForm from "../Components/ProductForm";
import ProductList from "../Components/ProductList";

export default function ProductsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestión de Productos Tecnológicos</h1>
      <ProductForm />
      <ProductList />
    </div>
  );
}

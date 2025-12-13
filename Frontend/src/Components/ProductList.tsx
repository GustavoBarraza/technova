import { useEffect, useState } from "react";
import { getAllProducts, deleteProduct, type Product } from "../Services/ProductService";
import { Card } from "../Components/UI/Card";


const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);


  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const items = await getAllProducts();
      setProducts(items);
    } catch (error) {
      console.error('Error fetching products:', error);
   
    }
  };
  fetchProducts();
}, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Productos Tecnológicos
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <Card
            key={p.sku}
            imageUrl={p.imageUrl}
            title={`${p.name} (${p.brand})`}
            price={p.price}
            category={p.category}
            isActive={p.isActive}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;

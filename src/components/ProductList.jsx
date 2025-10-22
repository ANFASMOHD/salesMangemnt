import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts()
      .then(res => setProducts(res.data))
      .catch(err => console.error("Error loading products", err));
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        Product List
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <div 
            key={product.productId} 
            className="bg-white rounded-lg shadow-md p-5 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
          >
            {/* Product Name */}
            <h3 className="text-xl font-semibold mb-3 text-gray-900">{product.productName}</h3>

            {/* Units */}
            <div className="text-gray-700 mb-3">
              {product.units?.map((unit, idx) => (
                <div key={unit.productUnitId} className="flex justify-between">
                  <span className="font-medium">${unit.price.toFixed(2)}</span>
                  <span>{unit.unit?.unitName} ({unit.unit?.unitAbbreviation})</span>
                </div>
              ))}
            </div>

            {/* Available Units */}
            <div className="text-sm text-gray-500 mt-auto">
              Units: {product.units?.map(u => u.unit?.unitName).join(", ")}
            </div>

            {/* Optional: Action Buttons */}
            <div className="mt-4 flex justify-end gap-2">
              <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors text-sm">
                Edit
              </button>
              <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors text-sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;

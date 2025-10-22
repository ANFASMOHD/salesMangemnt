import { useState } from "react";
import { createProduct } from "../services/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductForm = () => {
  const [productName, setProductName] = useState("");
  const [productCode, setProductCode] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [units, setUnits] = useState([{ unitId: "", price: "" }]);

  const handleUnitChange = (index, field, value) => {
    const newUnits = [...units];
    newUnits[index][field] = value;
    setUnits(newUnits);
  };

  const addUnit = () => setUnits([...units, { unitId: "", price: "" }]);
  const removeUnit = (index) => {
    const newUnits = units.filter((_, i) => i !== index);
    setUnits(newUnits.length ? newUnits : [{ unitId: "", price: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formattedUnits = units.map(u => ({
      unitId: u.unitId.trim(),
      price: parseFloat(u.price) || 0
    }));

    const payload = {
      productName: productName.trim(),
      productCode: productCode.trim(),
      productDescription: productDescription.trim(),
      units: formattedUnits
    };

    try {
      await createProduct(payload);
      toast.success("Product created successfully!"); 
      setProductName("");
      setProductCode("");
      setProductDescription("");
      setUnits([{ unitId: "", price: "" }]);
    } catch (err) {
      console.error(err.response?.data || err);
      toast.error("Error creating product. Check console."); 
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Product Name</label>
          <input
            type="text"
            value={productName}
            onChange={e => setProductName(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* Product Code */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Product Code</label>
          <input
            type="text"
            value={productCode}
            onChange={e => setProductCode(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Description</label>
          <textarea
            value={productDescription}
            onChange={e => setProductDescription(e.target.value)}
            rows="3"
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Units */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Units</label>
          {units.map((unit, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Unit Name (e.g., KG, PCS)"
                value={unit.unitId}
                onChange={e => handleUnitChange(index, "unitId", e.target.value)}
                className="flex-1 border border-gray-300 px-2 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={unit.price}
                onChange={e => handleUnitChange(index, "price", e.target.value)}
                className="flex-1 border border-gray-300 px-2 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                step="0.01"
                required
              />
              {units.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeUnit(index)}
                  className="text-red-500 font-bold px-2 py-1 rounded-md hover:bg-red-100"
                >
                  X
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addUnit}
            className="text-blue-600 font-medium hover:underline"
          >
            + Add Unit
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors"
        >
          Save Product
        </button>
      </form>

{/* toast */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
      />
    </div>
  );
};

export default ProductForm;

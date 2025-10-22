import { useEffect, useState } from "react";
import { getProducts, createSale } from "../services/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SaleForm = () => {
  const [products, setProducts] = useState([]);
  const [saleItems, setSaleItems] = useState([]);
  const [taxPercentage, setTaxPercentage] = useState(0);

  useEffect(() => {
    getProducts()
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const addProductToSale = () => {
    setSaleItems([...saleItems, { productId: "", productUnitId: "", quantity: 1 }]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...saleItems];
    updated[index][field] = value;
    setSaleItems(updated);
  };

  const getUnitPrice = (productId, unitId) => {
    const product = products.find(p => p.productId == productId);
    const unit = product?.units?.find(u => u.productUnitId == unitId);
    return unit ? unit.price : 0;
  };

  // totla item
  const getItemTotal = (item) => {
    const price = getUnitPrice(item.productId, item.productUnitId);
    return price * (item.quantity || 1);
  };
   // grand tootal
  const getGrandTotal = () => {
    const subtotal = saleItems.reduce((sum, item) => sum + getItemTotal(item), 0);

    //tax find
    const taxAmount = (subtotal * (taxPercentage || 0)) / 100;
    return subtotal + taxAmount;
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    // just 
    if (saleItems.length === 0) {
      toast.info("Add at least one product to sale.");
      return;
    }
    // payload
    const payload = saleItems.map(item => ({
      productId: Number(item.productId),
      saleUnits: [
        {
          productUnitId: Number(item.productUnitId),
          quantity: Number(item.quantity)
        }
      ],
      price: getItemTotal(item),
      taxPercentage: Number(taxPercentage)
    }));

    try {
      for (const sale of payload) {
      
        
        await createSale(sale);
      }
      toast.success("Sale created!");
      setSaleItems([]);
      
      // tax 
      
      setTaxPercentage(0);
    } catch (err) {
      console.error("---"+ err);
      toast.error("Error creating sale. Check console.");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create Sale</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {saleItems.map((item, index) => {
          const selectedProduct = products.find(p => p.productId == item.productId);
          const itemTotal = getItemTotal(item);

          return (
            <div key={index} className="border p-4 rounded-md bg-gray-50 shadow-sm">
              {/* product selct chyy */}
              <select
                value={item.productId}
                onChange={e => handleChange(index, "productId", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select Product</option>
                {products.map(p => (
                  <option key={p.productId} value={p.productId}>
                    {p.productName}
                  </option>
                ))}
              </select>

              {/*  Unit Selection chyy */}
              {selectedProduct && (
                <select
                  value={item.productUnitId}
                  onChange={e => handleChange(index, "productUnitId", e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select Unit</option>
                  {selectedProduct.units?.map(u => (
                    <option key={u.productUnitId} value={u.productUnitId}>
                      {u.unit?.unitName} ({u.unit?.unitAbbreviation}) — ${u.price.toFixed(2)}
                    </option>
                  ))}
                </select>
              )}

              {/* quantity */}
              <input
                type="number"
                placeholder="Quantity"
                value={item.quantity}
                onChange={e => handleChange(index, "quantity", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                min="1"
              />

              {/* item total */}
              <div className="text-right font-medium text-gray-700">
                Item Total: <span className="font-bold">${itemTotal.toFixed(2)}</span>
              </div>
            </div>
          );
        })}

        {/* add product button */}
        <button
          type="button"
          onClick={addProductToSale}
          className="text-blue-600 font-medium hover:underline"
        >
          + Add Product
        </button>

        {/* tax */}
        <input
          type="number"
          placeholder="Tax Percentage"
          value={taxPercentage}
          onChange={e => setTaxPercentage(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          step="0.01"
        />

        {/* grnd Total */}
        <div className="text-right font-bold text-lg">
          Grand Total: ${getGrandTotal().toFixed(2)}
        </div>


        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700 transition-colors"
        >
          Submit Sale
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

export default SaleForm;

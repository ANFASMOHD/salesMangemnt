import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import SaleForm from "./components/SaleForm";

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        {/* sidebar */}
        <div className="w-64 bg-white shadow-md p-6 flex flex-col fixed h-full">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Dashboard</h2>
          
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block mb-3 p-3 rounded transition-colors ${
                isActive ? "bg-blue-500 text-white" : "hover:bg-gray-200 text-gray-700"
              }`
            }
          >
            Product List
          </NavLink>

          <NavLink
            to="/add-product"
            className={({ isActive }) =>
              `block mb-3 p-3 rounded transition-colors ${
                isActive ? "bg-blue-500 text-white" : "hover:bg-gray-200 text-gray-700"
              }`
            }
          >
            Add Product
          </NavLink>

          <NavLink
            to="/sales"
            className={({ isActive }) =>
              `block mb-3 p-3 rounded transition-colors ${
                isActive ? "bg-blue-500 text-white" : "hover:bg-gray-200 text-gray-700"
              }`
            }
          >
            Sale Management
          </NavLink>
        </div>

    
        <div className="flex-1 ml-64 p-8">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/add-product" element={<ProductForm />} />
            <Route path="/sales" element={<SaleForm />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;


import { useState } from "react";
import Button from "../../shared-ui/components/Button";
import Input from "../../shared-ui/components/Input";

const Products = () => {
  const [search, setSearch] = useState("");

  const [products] = useState([
    {
      id: 1,
      name: "HVAC Fan Motor",
      code: "AV-FM001",
      category: "Fan Motors",
      price: "$120.00",
      stock: 25,
      status: "Active",
    },
    {
      id: 2,
      name: "Run Capacitor",
      code: "AV-RC002",
      category: "Capacitors",
      price: "$35.00",
      stock: 50,
      status: "Active",
    },
    {
      id: 3,
      name: "Air Filter",
      code: "AV-AF003",
      category: "Filtration",
      price: "$45.00",
      stock: 0,
      status: "Inactive",
    },
  ]);

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.code} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Products Management
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your HVAC spare parts inventory.
          </p>
        </div>

        <Button onClick={() => alert("Add Product feature coming soon!")}>
          + Add Product
        </Button>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">

        <div className="mb-6 max-w-sm">
          <Input
            label="Search Products"
            type="text"
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, code or category"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-4">Product</th>
                <th className="px-4 py-4">Code</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Price</th>
                <th className="px-4 py-4">Stock</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">

                  <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-800">
                    {product.name}
                  </td>

                  <td className="px-4 py-4 text-gray-600">
                    {product.code}
                  </td>

                  <td className="px-4 py-4 text-gray-600">
                    {product.category}
                  </td>

                  <td className="px-4 py-4 font-medium text-gray-800">
                    {product.price}
                  </td>

                  <td className="px-4 py-4 text-gray-600">
                    {product.stock}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        product.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4">
                    <button
                      onClick={() =>
                        alert(`Edit ${product.name} feature coming soon!`)
                      }
                      className="font-semibold text-blue-600 hover:text-blue-800"
                    >
                      Edit
                    </button>
                  </td>

                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
};

export default Products;

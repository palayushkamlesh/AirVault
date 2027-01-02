
import { useState } from "react";
import Input from "../../shared-ui/components/Input";

const Customers = () => {
  const [search, setSearch] = useState("");

  const [customers] = useState([
    {
      id: 1,
      name: "John Smith",
      email: "john@example.com",
      phone: "0412345678",
      company: "Smith HVAC Services",
      status: "Active",
    },
    {
      id: 2,
      name: "David Wilson",
      email: "david@example.com",
      phone: "0423456789",
      company: "Wilson Refrigeration",
      status: "Active",
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "michael@example.com",
      phone: "0434567890",
      company: "Brown Air Solutions",
      status: "Inactive",
    },
  ]);

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.company}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Customers Management
        </h1>

        <p className="mt-2 text-gray-500">
          View and manage AirVault customer accounts.
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">

        {/* Customer Summary */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Total Customers</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-800">
              {customers.length}
            </h2>
          </div>

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-green-700">Active Customers</p>
            <h2 className="mt-2 text-2xl font-bold text-green-800">
              {customers.filter((customer) => customer.status === "Active").length}
            </h2>
          </div>

          <div className="rounded-lg bg-red-50 p-4">
            <p className="text-sm text-red-700">Inactive Customers</p>
            <h2 className="mt-2 text-2xl font-bold text-red-800">
              {customers.filter((customer) => customer.status === "Inactive").length}
            </h2>
          </div>

        </div>

        {/* Search */}
        <div className="mb-6 max-w-sm">
          <Input
            label="Search Customers"
            type="text"
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email or company"
          />
        </div>

        {/* Customer Table */}
        <div className="overflow-x-auto">

          <table className="w-full text-left text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-4">Customer</th>
                <th className="px-4 py-4">Email</th>
                <th className="px-4 py-4">Phone</th>
                <th className="px-4 py-4">Company</th>
                <th className="px-4 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">

                  <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-800">
                    {customer.name}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                    {customer.email}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                    {customer.phone}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                    {customer.company}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        customer.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    No customers found.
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

export default Customers;

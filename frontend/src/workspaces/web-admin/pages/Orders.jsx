
import { useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([
    {
      id: "AV-1001",
      customer: "John Smith",
      date: "20 December 2026",
      total: "$245.00",
      status: "Delivered",
    },
    {
      id: "AV-1002",
      customer: "David Wilson",
      date: "24 December 2026",
      total: "$520.00",
      status: "Processing",
    },
    {
      id: "AV-1003",
      customer: "Michael Brown",
      date: "28 December 2026",
      total: "$180.00",
      status: "Pending",
    },
  ]);

  const handleStatusChange = (orderId, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Processing":
        return "bg-blue-100 text-blue-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Orders Management
        </h1>

        <p className="mt-2 text-gray-500">
          View customer orders and manage their status.
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">

        <div className="mb-6 flex flex-wrap gap-3">
          <div className="rounded-lg bg-gray-100 px-4 py-3">
            <p className="text-xs text-gray-500">Total Orders</p>
            <p className="text-xl font-bold text-gray-800">
              {orders.length}
            </p>
          </div>

          <div className="rounded-lg bg-yellow-50 px-4 py-3">
            <p className="text-xs text-yellow-700">Pending</p>
            <p className="text-xl font-bold text-yellow-800">
              {orders.filter((order) => order.status === "Pending").length}
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 px-4 py-3">
            <p className="text-xs text-blue-700">Processing</p>
            <p className="text-xl font-bold text-blue-800">
              {orders.filter((order) => order.status === "Processing").length}
            </p>
          </div>

          <div className="rounded-lg bg-green-50 px-4 py-3">
            <p className="text-xs text-green-700">Delivered</p>
            <p className="text-xl font-bold text-green-800">
              {orders.filter((order) => order.status === "Delivered").length}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-4">Order ID</th>
                <th className="px-4 py-4">Customer</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Total</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Update Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">

                  <td className="whitespace-nowrap px-4 py-4 font-semibold text-blue-700">
                    {order.id}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-gray-700">
                    {order.customer}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                    {order.date}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-800">
                    {order.total}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
};

export default Orders;

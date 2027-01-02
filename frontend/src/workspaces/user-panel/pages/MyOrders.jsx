
const MyOrders = () => {
  const orders = [
    {
      id: "AV-1001",
      date: "20 December 2026",
      items: "Fan Motor, Run Capacitor",
      total: "$245.00",
      status: "Delivered",
    },
    {
      id: "AV-1002",
      date: "24 December 2026",
      items: "Air Filter, Compressor",
      total: "$520.00",
      status: "Processing",
    },
    {
      id: "AV-1003",
      date: "28 December 2026",
      items: "Refrigeration Brassware",
      total: "$180.00",
      status: "Pending",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Processing":
        return "bg-blue-100 text-blue-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            My Orders
          </h1>

          <p className="mt-2 text-gray-500">
            View your order history and track your purchases.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-sm">

          <div className="border-b border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Order History
            </h2>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Items</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">

                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-blue-700">
                      {order.id}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                      {order.date}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {order.items}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-800">
                      {order.total}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        </div>

      </div>
    </div>
  );
};

export default MyOrders;

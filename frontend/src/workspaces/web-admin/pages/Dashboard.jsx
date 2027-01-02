
const Dashboard = () => {
  const stats = [
    { title: "Total Products", value: "0", icon: "🔧" },
    { title: "Total Orders", value: "0", icon: "📦" },
    { title: "Total Customers", value: "0", icon: "👥" },
    { title: "Pending Orders", value: "0", icon: "⏳" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-gray-500">
          Welcome to the AirVault administration dashboard.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                  {stat.value}
                </h2>
              </div>

              <span className="text-3xl">
                {stat.icon}
              </span>
            </div>
          </div>
        ))}

      </div>

      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800">
          Recent Activity
        </h2>

        <p className="mt-3 text-sm text-gray-500">
          Recent orders and customer activities will appear here.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;


import { Link } from "react-router-dom";

const Dashboard = () => {
  const dashboardCards = [
    {
      title: "My Orders",
      description: "View and track your orders.",
      link: "/my-orders",
      icon: "📦",
    },
    {
      title: "My Profile",
      description: "Manage your account information.",
      link: "/profile",
      icon: "👤",
    },
    {
      title: "Browse Products",
      description: "Explore available HVAC spare parts.",
      link: "/products",
      icon: "🔧",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 sm:px-8">

      <div className="mx-auto max-w-6xl">

        {/* Welcome Section */}
        <div className="mb-8 rounded-xl bg-blue-700 p-8 text-white">
          <h1 className="text-3xl font-bold">
            Welcome to AirVault!
          </h1>

          <p className="mt-2 text-blue-100">
            Manage your trade account and HVAC spare parts orders.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {dashboardCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 text-4xl">
                {card.icon}
              </div>

              <h2 className="text-xl font-semibold text-gray-800">
                {card.title}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {card.description}
              </p>

              <Link
                to={card.link}
                className="mt-5 inline-block font-semibold text-blue-600 hover:text-blue-800"
              >
                View Details →
              </Link>
            </div>
          ))}

        </div>

        {/* Account Information */}
        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800">
            Account Overview
          </h2>

          <p className="mt-3 text-gray-600">
            Your AirVault customer dashboard is ready.
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Your order history and account information will appear here
            once connected to the backend.
          </p>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;

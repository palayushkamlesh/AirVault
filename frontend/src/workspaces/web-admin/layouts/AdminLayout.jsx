
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "📊" },
    { name: "Products", path: "/admin/products", icon: "🔧" },
    { name: "Orders", path: "/admin/orders", icon: "📦" },
    { name: "Customers", path: "/admin/customers", icon: "👥" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transition-transform duration-300 md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-gray-700 px-6 py-6">
          <h1 className="text-2xl font-bold text-blue-400">
            AirVault
          </h1>
          <p className="mt-1 text-xs text-gray-400">
            Administration Panel
          </p>
        </div>

        <nav className="space-y-2 p-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              <span>{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="min-w-0 flex-1">

        <header className="flex items-center justify-between border-b bg-white px-4 py-4 sm:px-6">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={sidebarOpen}
            >
              ☰
            </button>

            <h2 className="text-lg font-semibold text-gray-800">
              Admin Panel
            </h2>
          </div>

          <span className="text-sm text-gray-500">
            Administrator
          </span>

        </header>

        <main className="p-4 sm:p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default AdminLayout;

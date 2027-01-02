
const Products = () => {
  const categories = [
    {
      name: "Compressors",
      description: "HVAC and refrigeration compressors.",
    },
    {
      name: "Fan Motors",
      description: "Replacement motors for HVAC systems.",
    },
    {
      name: "Run Capacitors",
      description: "Capacitors for HVAC applications.",
    },
    {
      name: "Refrigeration Brassware",
      description: "Brass fittings and refrigeration components.",
    },
    {
      name: "Filtration Media",
      description: "Air filtration products and materials.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold text-gray-900">
          Our Products
        </h1>

        <p className="mt-4 text-gray-600">
          Explore HVAC and refrigeration spare-part categories.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.name}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-gray-800">
                {category.name}
              </h2>

              <p className="mt-3 text-gray-600">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;

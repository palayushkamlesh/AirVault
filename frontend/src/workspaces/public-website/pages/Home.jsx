import Button from "../../shared-ui/components/Button";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-slate-900 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Your Trusted HVAC Spare Parts Supplier
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-gray-300">
            Find quality HVAC and refrigeration spare parts for
            your trade business with AirVault.
          </p>

          <div className="mt-8">
            <Button
              onClick={() => {
                window.location.href = "/products";
              }}
            >
              Explore Products
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold text-gray-800">
            Why Choose AirVault?
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Quality Products",
                description:
                  "HVAC and refrigeration spare parts for trade professionals.",
              },
              {
                title: "Trade Focused",
                description:
                  "A convenient platform designed for licensed Australian tradespeople.",
              },
              {
                title: "Reliable Dispatch",
                description:
                  "Delivery support through Australia Post and StarTrack.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-gray-200 p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-gray-800">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
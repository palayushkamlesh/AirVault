
const About = () => {
  return (
    <div className="bg-white">
      <section className="bg-slate-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-4xl font-bold md:text-5xl">
            About AirVault
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-300">
            Supporting HVAC and refrigeration professionals with
            reliable spare-parts supply solutions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900">
          Who We Are
        </h2>

        <p className="mt-5 max-w-4xl leading-8 text-gray-600">
          AirVault is an online platform developed for Advanced Air Parts
          Pty Ltd. We aim to make sourcing HVAC and refrigeration spare
          parts more convenient for licensed Australian trade professionals.
        </p>

        <h2 className="mt-12 text-3xl font-bold text-gray-900">
          What We Offer
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            "HVAC spare parts",
            "Refrigeration components",
            "Trade-focused ordering",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-gray-200 p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-800">
                {item}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;

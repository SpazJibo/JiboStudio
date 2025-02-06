export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to JiboStudio LLC
        </h1>
        <p className="text-lg text-gray-600 dark:text-white">
          We specialize in Cloud, Mobile, and AI consulting to accelerate your
          business innovation.
        </p>
      </section>

      {/* Offerings Section */}
      <section>
        <h2 className="text-3xl font-bold dark:text-light text-center mb-8">
          Our Offerings
        </h2>
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          {/* Cloud Consulting Card */}
          <div className="bg-gradient-to-b to-primary from-secondary text-light shadow-md rounded-lg overflow-hidden flex-1">
            <img
              src="/images/cloudservices.png"
              alt="Cloud Consulting"
              className="w-full h-[128px] object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">Cloud Consulting</h3>
              <p className="text-color-light">
                Optimize and scale your cloud infrastructure with our expert
                consulting services.
              </p>
            </div>
          </div>

          {/* Mobile Consulting Card */}
          <div className="bg-gradient-to-b to-primary from-secondary text-light shadow-md rounded-lg overflow-hidden flex-1">
            <img
              src="/images/mobileservice.png"
              alt="Mobile Consulting"
              className="w-full h-[128px] object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">Mobile Consulting</h3>
              <p className="text-color-light">
                Transform your mobile strategy with innovative solutions that
                drive engagement.
              </p>
            </div>
          </div>

          {/* AI Consulting Card */}
          <div className="bg-gradient-to-b to-primary from-secondary text-light shadow-md rounded-lg overflow-hidden flex-1">
            <img
              src="/images/ai.png"
              alt="AI Consulting"
              className="w-full h-[128px] object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">AI Consulting</h3>
              <p className="text-color-light">
                Leverage the power of artificial intelligence to streamline your
                operations and drive growth.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

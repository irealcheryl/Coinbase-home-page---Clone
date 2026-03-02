import HeroImage from "../assets/Hero__4_.png";

const HeroSection = () => {
  return (
    <div className="py-18 px-4 sm:px-6 lg:px-24 flex flex-col md:flex-row items-center">
      <div className="w-full md:w-1/2">
        <img
          loading="eager"
          src={HeroImage}
          alt="Hero"
          className="rounded-[45px] w-full h-auto"
        />
        <p className="text-gray-500 mt-2 text-sm">
          Stocks and prediction markets not available in your jurisdiction.
        </p>
      </div>
      <div className="mt-8 md:mt-0 md:ml-10 flex flex-col justify-center gap-4 w-full md:w-1/2">
        <div className="flex flex-col max-w-xl gap-4">
          <h1 className="text-4xl md:text-7xl leading-tight font-serif">
            The future of{" "}
            <span className="[word-spacing:0rem]">finance is here.</span>
          </h1>
          <p className=" text-lg font-semibold">
            Trade crypto and more on a platform you can trust.
          </p>
          <div className="flex flex-col sm:flex-row">
            <input
              type="email"
              placeholder="satoshi@nakamoto.com"
              className="border rounded-2xl w-full sm:w-auto h-15 text-lg px-3"
            />
            <button
              type="button"
              className="text-white rounded-full py-4 px-8 bg-blue-600 font-extrabold text-lg whitespace-nowrap hover:bg-blue-700 transition-colors mt-4 sm:mt-0 sm:ml-4"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

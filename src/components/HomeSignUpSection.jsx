import coinLogos from "../assets/image.png";

const HomeSignUpSection = () => {
  return (
    <div className="flex flex-col mt-12 mb-20 px-4 sm:px-6 lg:px-24">
      <div className="flex flex-col md:flex-row items-center">
        <div className="py-18 flex flex-col gap-5 w-full md:w-1/2">
          <div>
            <p className="text-4xl md:text-7xl leading-tight font-serif">
              Take control <br /> of your money
            </p>
            <p className="text-2xl mt-2">
              Start your portfolio today and discover crypto
            </p>
          </div>
          <div className=" flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="satoshinakamoto.com"
              className="border py-3 pl-5 pr-40 rounded-2xl w-full sm:w-auto"
            />
            <button
              type="button"
              className="bg-blue-600 text-white font-black w-fit py-5 px-8 rounded-full"
            >
              Sign up
            </button>
          </div>
        </div>
        <div className="flex justify-center mt-10 md:mt-0 md:ml-11 w-full md:w-1/2">
          <img
            src={coinLogos}
            alt="Coinbase Homepage Crypto Circle"
            loading="eager"
            className="max-w-full h-auto"
          />
        </div>
      </div>
      <div className="flex flex-col text-center mt-12 px-4">
        <p className="text-base text-gray-700">
          DEX trading is offered by Coinbase Bermuda Technologies Ltd.
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Products and features may not be available in all regions. Information
          is for informational purposes only, and is not (i) an offer, or
          solicitation of an offer, to invest in, or to buy or sell, any
          interests or shares, or to participate in any investment or trading
          strategy or (ii) intended to provide accounting, legal, or tax advice,
          or investment recommendations. Trading cryptocurrency comes with risk.
        </p>
      </div>
    </div>
  );
};

export default HomeSignUpSection;

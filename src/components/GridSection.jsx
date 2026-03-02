import AdvancedImg from "../assets/Advanced.png";
import ZeroFees from "../assets/zero_fees_us.png";
import CB from "../assets/CB_LOLP__1_.png";

const GridSection = () => {
  return (
    <div className="py-18 px-4 sm:px-6 lg:px-24 flex flex-col">
      {/*First GridSection*/}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row gap-8">
          <img
            src={AdvancedImg}
            alt="Advance"
            loading="eager"
            className="rounded-[45px] w-full md:w-1/2 h-auto"
          />
          <div className="flex flex-col mt-8 md:mt-20 gap-5 w-full md:w-1/2">
            <p className="text-3xl md:text-5xl leading-tight font-serif">
              Powerful tools, designed <br /> for the advanced trader.
            </p>
            <p className="text-gray-500 text-base">
              Powerful analytical tools with the safety and security of Coinbase
              deliver the ultimate trading experience. Tap into sophisticated
              charting capabilities, real-time order books, and deep liquidity
              across hundreds of markets.
            </p>
            <button
              type="button"
              className="bg-black text-white font-black w-fit py-6 px-10 rounded-full"
            >
              Start trading
            </button>
          </div>
        </div>
      </div>
      {/*Second GridSection*/}

      <div className="flex flex-col md:flex-row gap-12 mb-12">
        <div className="gap-3 flex flex-col justify-center w-full md:w-1/2">
          <p className="py-2 px-5 border rounded-2xl text-gray-500 border-gray-500 w-fit">
            <span className="mr-5">C</span>COINBASE ONE
          </p>
          <p className="text-3xl md:text-5xl leading-tight font-serif">
            Zero trading fees, <br /> more rewards.
          </p>
          <p className="text-base">
            Get more out of crypto with one membership: zero trading fees,
            boosted rewards, priority support, and more.
          </p>
          <button
            type="button"
            className="bg-black text-white font-black w-fit py-6 px-10 rounded-full"
          >
            Claim free trial
          </button>
        </div>
        <div className=" bg-gray-200 rounded-[45px] w-full md:w-1/2 flex justify-center">
          <img
            src={ZeroFees}
            alt="Zero Fees"
            loading="eager"
            className="rounded-[45px] w-full h-auto"
          />
        </div>
      </div>
      {/*Third Section*/}
      <div className="flex flex-col md:flex-row gap-12 mb-12">
        <div className=" bg-gray-200 rounded-[45px] w-full md:w-1/2 flex justify-center">
          <img
            src={CB}
            alt="Zero Fees"
            loading="eager"
            className="rounded-[45px] w-full h-auto"
          />
        </div>
        <div className="gap-3 flex flex-col justify-center w-full md:w-1/2">
          <p className="py-2 px-5 border rounded-2xl text-gray-500 border-gray-500 w-fit">
            <span className="mr-5">C</span>BASE APP
          </p>
          <p className="text-3xl md:text-5xl leading-tight font-serif">
            Countless ways to earn <br /> crypto with the Base App.
          </p>
          <p className="text-base">
            An everything app to trade, create, discover, and chat, all in one
            place.
          </p>
          <button
            type="button"
            className="bg-black text-white font-black w-fit py-6 px-10 rounded-full"
          >
            Learn more
          </button>
        </div>
      </div>
    </div>
  );
};

export default GridSection;

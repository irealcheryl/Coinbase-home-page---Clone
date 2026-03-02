import usdc from "../assets/usdc.png";
import replace from "../assets/Replace_Bank.png";
import learn from "../assets/Learn_Illustration_Ultimate_Guide_Bitcoin.png";

const LearnMoreSection = () => {
  return (
    <div className="bg-[rgb(238,240,243)] py-18 px-4 sm:px-6 lg:px-24 flex flex-col mb-2">
      <div className="flex flex-col md:flex-row md:gap-24">
        <p className="text-4xl md:text-6xl leading-tight font-serif">
          New to crypto? <br /> Learn some <br /> crypto basics
        </p>
        <div className="flex flex-col gap-10 mt-6 md:mt-0">
          <p className="text-gray-600 text-[18px]">
            Beginner guides, practical tips, and market updates for <br />
            first-timers, experienced investors, and everyone in <br /> between
          </p>
          <button
            type="button"
            className="bg-black text-white font-black w-fit py-6 px-10 rounded-full"
          >
            Read more
          </button>
        </div>
      </div>
      <div className="bg-[rgb(238,240,243)] flex flex-col sm:flex-row gap-10 mt-10">
        {[
          {
            img: usdc,
            title: "USDC: The digital dollar for the global crypto economy",
            text: "Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more equitable. We co-founded the Centre Consortium in 2018 to invest in the build of USDC, and since then it has become the second largest stablecoin by market capitalization.",
          },
          {
            img: replace,
            title: "Can crypto really replace your bank account?",
            text: "If you’re a big enough fan of crypto, you’ve probably heard the phrase “be your own bank” or the term “bankless” — the idea being that crypto can offer more control over your financial future than traditional finance. But how much of your financial life really can be accomplished via crypto?",
          },
          {
            img: learn,
            title: "When is the best time to invest in crypto?",
            text: "Cryptocurrencies like Bitcoin can experience daily (or even hourly) price volatility. As with any kind of investment, volatility may cause uncertainty, fear of missing out, or fear of participating at all. When prices are fluctuating, how do you know when to buy?",
          },
        ].map(({ img, title, text }) => (
          <div key={title} className="w-full sm:w-1/3 mt-10">
            <a href="#" className="group">
              <img
                src={img}
                alt={title}
                className="rounded-4xl w-full h-auto"
              />
              <p className="text-2xl md:text-4xl leading-tight font-serif line-clamp-2 group-hover:underline ">
                {title}
              </p>
              <p className="line-clamp-3 text-sm md:text-base">{text}</p>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearnMoreSection;

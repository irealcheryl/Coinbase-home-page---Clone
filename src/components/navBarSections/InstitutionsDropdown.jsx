import {
  ArrowsRightLeftIcon,
  ClockIcon,
  Cog6ToothIcon,
  CubeTransparentIcon,
  GlobeAltIcon,
  ReceiptPercentIcon,
  ShieldCheckIcon,
  Square2StackIcon,
} from "@heroicons/react/24/outline";
import { ChevronRightIcon } from "@heroicons/react/24/solid";

const InstitutionsDropdown = () => {
  const primeItems = [
    {
      title: "Trading and Financing",
      subtitle: "Professional prime brokerage services",
      icon: <ClockIcon className="size-5" />,
    },
    {
      title: "Custody",
      subtitle: "Securely store all your digital assets",
      icon: <ShieldCheckIcon className="size-5" />,
    },
    {
      title: "Staking",
      subtitle: "Explore staking across our products",
      icon: <ReceiptPercentIcon className="size-5" />,
    },
    {
      title: "Onchain Wallet",
      subtitle: "Institutional-grade wallet to get onchain",
      icon: <Square2StackIcon className="size-5" />,
    },
  ];

  const marketItems = [
    {
      title: "Exchange",
      subtitle: "Spot markets for high-frequency trading",
      icon: <ArrowsRightLeftIcon className="size-5" />,
    },
    {
      title: "International Exchange",
      subtitle: "Access perpetual futures markets",
      icon: <GlobeAltIcon className="size-5" />,
    },
    {
      title: "Derivatives Exchange",
      subtitle: "Trade an accessible futures market",
      icon: <CubeTransparentIcon className="size-5" />,
    },
    {
      title: "Verified Pools",
      subtitle: "Transparent, verified liquidity pools",
      icon: <Cog6ToothIcon className="size-5" />,
    },
  ];

  return (
    <div className="items-center bg-white relative px-4 py-6 md:px-[109px] md:py-[18px] flex justify-center">
      <div className="grid grid-cols-2 gap-7 w-5xl">
        {/* Prime column */}
        <div className="flex-1">
          <div className="flex items-center gap-1 mb-4 cursor-pointer hover:bg-gray-100 rounded-xl px-3 py-2 w-fit">
            <span className="font-bold text-base">Prime</span>
            <ChevronRightIcon className="size-4" />
          </div>
          <ul className="gap-3">
            {primeItems.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <div className="bg-gray-200 rounded-2xl p-4 shrink-0">
                  {item.icon}
                </div>
                <div className="ml-3">
                  <p className="font-sans text-[1.2rem] font-semibold">
                    {item.title}
                  </p>
                  <p className="text-gray-500 font-semibold">{item.subtitle}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Markets column */}
        <div className="flex-1">
          <p className="font-bold text-base mb-4 px-3 py-2">Markets</p>
          <ul className="gap-3">
            {marketItems.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <div className="bg-gray-200 rounded-2xl p-4 shrink-0">
                  {item.icon}
                </div>
                <div className="ml-3">
                  <p className="font-sans text-[1.2rem] font-semibold">
                    {item.title}
                  </p>
                  <p className="text-gray-500 font-semibold">{item.subtitle}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default InstitutionsDropdown;

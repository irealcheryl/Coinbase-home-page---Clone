import {
  BuildingLibraryIcon,
  CircleStackIcon,
  CreditCardIcon,
  CubeTransparentIcon,
  CurrencyDollarIcon,
  Square2StackIcon,
  WalletIcon,
} from "@heroicons/react/24/outline";
import { ChevronRightIcon } from "@heroicons/react/24/solid";

const DeveloperDropDown = () => {
  const developerItems = [
    {
      title: "Payments",
      subtitle: "Fast and global stablecoin payments with a single integration",
      icon: <CurrencyDollarIcon className="size-5" />,
    },
    {
      title: "Trading",
      subtitle: "Launch crypto trading and custody for your users",
      icon: <CubeTransparentIcon className="size-5" />,
    },
    {
      title: "Wallets",
      subtitle: "Deploy customizable and scalable wallets for your business",
      icon: <WalletIcon className="size-5" />,
    },
    {
      title: "Stablecoins",
      subtitle: "Access USDC and Coinbase Custom Stablecoins",
      icon: <CircleStackIcon className="size-5" />,
    },
  ];

  const solutionItems = [
    {
      title: "Banks & Brokerages",
      subtitle:
        "Secure, regulated offerings for retail, private banking, & institutional clients",
      icon: <BuildingLibraryIcon className="size-5" />,
    },
    {
      title: "Payment Firms",
      subtitle:
        "Near-instant, low-cost, global payment rails for modern providers",
      icon: <CreditCardIcon className="size-5" />,
    },
    {
      title: "Startups",
      subtitle: "Launch your business with the world's leader in crypto",
      icon: <Square2StackIcon className="size-5" />,
    },
  ];

  return (
    <div className="items-center bg-white relative px-4 py-6 md:px-[109px] md:py-[18px] flex justify-center">
      <div className="grid grid-cols-2 gap-7 w-5xl">
        {/* Left: Coinbase Developer Platform */}
        <div className="flex-1">
          <div className="flex items-center gap-1 mb-2 cursor-pointer hover:bg-gray-100 rounded-xl px-3 py-2 w-fit">
            <span className="font-bold text-base">
              Coinbase Developer Platform
            </span>
            <ChevronRightIcon className="size-4" />
          </div>
          <ul>
            {developerItems.map((item) => (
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

        {/* Right: Solutions for any company */}
        <div className="flex-1">
          <p className="font-bold text-base mb-2 px-3 py-2">
            Solutions for any company
          </p>
          <ul>
            {solutionItems.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <div className="bg-gray-200 rounded-2xl p-4 shrink-0">
                  {item.icon}
                </div>
                <div className="ml-3">
                  <p className="font-bold text-sm">{item.title}</p>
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

export default DeveloperDropDown;

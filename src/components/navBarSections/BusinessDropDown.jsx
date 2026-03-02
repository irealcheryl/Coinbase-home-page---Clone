import {
  ArrowPathIcon,
  BriefcaseIcon,
  CircleStackIcon,
  CreditCardIcon,
  ShoppingCartIcon,
} from "@heroicons/react/24/outline";

const BusinessDropDown = () => {
  const businessItems = [
    {
      title: "Business",
      subtitle: "Crypto trading and payments for startups and SMBs",
      icon: <BriefcaseIcon className="size-5" />,
    },
    {
      title: "Payments",
      subtitle: "The stablecoin payments stack for commerce platforms",
      icon: <CreditCardIcon className="size-5" />,
    },
    {
      title: "Commerce",
      subtitle: "Start accepting crypto payments",
      icon: <ShoppingCartIcon className="size-5" />,
    },
    {
      title: "Asset Listings",
      subtitle: "List your asset on Coinbase",
      icon: <CircleStackIcon className="size-5" />,
    },
    {
      title: "Token Manager",
      subtitle: "The platform for token distributions, vesting, and lockups",
      icon: <ArrowPathIcon className="size-5" />,
    },
  ];

  return (
    <div className="items-center bg-white relative px-4 py-6 md:px-[109px] md:py-[18px] flex justify-center">
      {" "}
      <ul className="grid grid-cols-2 gap-7 w-full max-w-5xl">
        {businessItems.map((item) => (
          <li key={item.title}>
            {" "}
            <div className="gap-2 p-2 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors">
              <div className="flex flex-row">
                <div className="bg-gray-200 rounded-2xl p-4 shrink-0">
                  {item.icon}
                </div>
                <div className="ml-3">
                  <p className="font-sans text-[1.2rem] font-semibold">
                    {item.title}
                  </p>
                  <p className="text-gray-500 font-semibold">{item.subtitle}</p>
                </div>
              </div>
            </div>
          </li>
        ))}{" "}
      </ul>
    </div>
  );
};

export default BusinessDropDown;

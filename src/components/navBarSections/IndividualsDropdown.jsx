import {
  AcademicCapIcon,
  BoltIcon,
  CreditCardIcon,
  CurrencyPoundIcon,
  LinkIcon,
  ReceiptPercentIcon,
  SparklesIcon,
  Square2StackIcon,
  TagIcon,
  WalletIcon,
} from "@heroicons/react/24/solid";

const IndividualsDropdown = () => {
  const individualItems = [
    {
      title: "Buy and sell",
      subtitle: "Buy, sell, and use crypto",
      icon: <CurrencyPoundIcon className="size-5" />,
    },
    {
      title: "Advanced",
      subtitle: "Professional-grade trading tools",
      icon: <BoltIcon className="size-5" />,
    },
    {
      title: "Base App",
      subtitle: "Post, earn, trade, and chat, all in one place",
      icon: <Square2StackIcon className="size-5" />,
    },
    {
      title: "Earn",
      subtitle: "Stake your crypto and earn rewards",
      icon: <ReceiptPercentIcon className="size-5" />,
    },
    {
      title: "Coinbase One",
      subtitle: "Get zero trading fees and more",
      icon: <TagIcon className="size-5" />,
    },
    {
      title: "Coinbase Wealth",
      subtitle: "Institutional-grade services for UHNW",
      icon: <SparklesIcon className="size-5" />,
    },
    {
      title: "Private Client",
      subtitle: "For trusts, family offices, UHNWIs",
      icon: <SparklesIcon className="size-5" />,
    },
    {
      title: "Credit Card",
      subtitle: "Earn up to 4% bitcoin back",
      icon: <CreditCardIcon className="size-5" />,
    },
    {
      title: "Onchain",
      subtitle: "Dive into the world of onchain apps",
      icon: <LinkIcon className="size-5" />,
    },
    {
      title: "Debit Card",
      subtitle: "Spend crypto, get crypto back",
      icon: <WalletIcon className="size-5" />,
    },
    {
      title: "Learn",
      subtitle: "Crypto tips and guides",
      icon: <AcademicCapIcon className="size-5" />,
    },
  ];

  return (
    <div className="items-center bg-white relative px-4 py-6 md:px-[109px] md:py-[18px] flex justify-center">
      {" "}
      <ul className="grid grid-cols-2 gap-7 w-full max-w-5xl">
        {individualItems.map((item) => (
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
export default IndividualsDropdown;

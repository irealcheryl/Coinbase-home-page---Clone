import {
  BriefcaseIcon,
  ChatBubbleLeftRightIcon,
  InformationCircleIcon,
  NewspaperIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

const CompanyDropdown = () => {
  const companyItems = [
    {
      title: "About",
      subtitle: "Powering the crypto economy",
      icon: <InformationCircleIcon className="size-5" />,
    },
    {
      title: "Careers",
      subtitle: "Work with us",
      icon: <BriefcaseIcon className="size-5" />,
    },
    {
      title: "Affiliates",
      subtitle: "Help introduce the world to crypto",
      icon: <UserGroupIcon className="size-5" />,
    },
    {
      title: "Support",
      subtitle: "Find answers to your questions",
      icon: <ChatBubbleLeftRightIcon className="size-5" />,
    },
    {
      title: "Blog",
      subtitle: "Read the latest from Coinbase",
      icon: <NewspaperIcon className="size-5" />,
    },
    {
      title: "Security",
      subtitle: "The most trusted & secure",
      icon: <ShieldCheckIcon className="size-5" />,
    },
  ];

  return (
    <div className="items-center bg-white relative px-4 py-6 md:px-[109px] md:py-[18px] flex justify-center">
      {" "}
      <ul className="grid grid-cols-2 gap-7 w-full max-w-5xl">
        {companyItems.map((item) => (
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

export default CompanyDropdown;

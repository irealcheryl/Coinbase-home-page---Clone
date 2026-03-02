import axios from "axios";
import { useEffect, useState } from "react";

const CryptoTickerSection = () => {
  const [activeTab, setActiveTab] = useState("tradable");
  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCryptos = async () => {
      try {
        setLoading(true);
        setError(null);

        let url =
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=ghc&sparkline=false&per_page=6";

        if (activeTab === "gainers") {
          // Get top 250 and sort by price change
          url =
            "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&sparkline=false&per_page=250&order=market_cap_desc";
        } else if (activeTab === "new") {
          // Get trending coins
          url = "https://api.coingecko.com/api/v3/search/trending";
        } else {
          // Tradable - by market cap
          url =
            "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&sparkline=false&per_page=6";
        }

        const response = await axios.get(url);

        if (activeTab === "gainers") {
          // Sort by % change
          const sorted = response.data
            .filter((c) => c.price_change_percentage_24h != null)
            .sort(
              (a, b) =>
                (b.price_change_percentage_24h || 0) -
                (a.price_change_percentage_24h || 0),
            )
            .slice(0, 6);
          setCryptos(sorted);
        } else if (activeTab === "new") {
          // Transform trending data
          const transformed = response.data.coins.slice(0, 6).map((item) => ({
            id: item.item.id,
            name: item.item.name,
            symbol: item.item.symbol,
            image: item.item.large,
            current_price: item.item.price_btc, // Note: in BTC, not USD
            price_change_percentage_24h: 0,
          }));
          setCryptos(transformed);
        } else {
          setCryptos(response.data);
        }
      } catch (err) {
        console.error("Error fetching cryptos:", err);
        setError("Failed to load crypto data");
      } finally {
        setLoading(false);
      }
    };

    fetchCryptos();
  }, [activeTab]);

  return (
    <div className="bg-[rgb(238,240,243)] flex flex-col md:flex-row px-4 sm:px-6 lg:px-24 py-18 items-center gap-8">
      <div className="flex flex-col gap-5 w-full md:w-1/2">
        <p className="font-serif text-3xl md:text-5xl">
          Explore crypto like Bitcoin, Ethereum, and Dogecoin.
        </p>
        <p className="text-gray-600">
          Simply and securely buy, sell, and manage hundreds of
          cryptocurrencies.
        </p>
        <button
          type="button"
          className="py-6 px-14 w-fit rounded-full bg-black text-white font-bold text-1.5xl hover:bg-gray-800"
        >
          See more assets
        </button>
      </div>

      <div className="flex flex-col py-10 px-10 bg-black rounded-[45px] w-full md:w-auto">
        {/* Tab Navigation */}
        <div className="flex gap-6 mb-8">
          {["tradable", "gainers", "new"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-bold text-[1.1rem] pb-2 ${
                activeTab === tab
                  ? "text-white border-b-2 border-white"
                  : "text-gray-400"
              }`}
            >
              {tab === "tradable" && "Tradable"}
              {tab === "gainers" && "Top gainers"}
              {tab === "new" && "New on Coinbase"}
            </button>
          ))}
        </div>

        {/* Crypto List */}
        <div className="space-y-3">
          {loading && <p className="text-gray-400">Loading...</p>}
          {error && <p className="text-red-400">{error}</p>}
          {!loading && !error && cryptos.length === 0 && (
            <p className="text-gray-400">No data available</p>
          )}
          {!loading &&
            !error &&
            cryptos.map((crypto) => (
              <div
                key={crypto.id}
                className="flex items-center justify-between py-2 px-2"
              >
                <div className="flex items-center gap-3 flex-1">
                  <img
                    src={crypto.image}
                    alt={crypto.name}
                    className="w-8 h-8"
                  />
                  <p className="text-white font-semibold">{crypto.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">
                    ${crypto.current_price.toLocaleString()}
                  </p>
                  <p
                    className={`text-xs font-semibold ${
                      crypto.price_change_percentage_24h >= 0
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {crypto.price_change_percentage_24h >= 0 ? "📈" : "📉"}
                    {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default CryptoTickerSection;

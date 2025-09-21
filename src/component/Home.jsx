import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  const [matchData, setMatchData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch match data
  async function fetchData() {
    const url = `https://cricbuzz-cricket.p.rapidapi.com/series/v1/7607`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": " f193003404msh609660b79db23bep1242bdjsn6d0a22f1d56b",
        "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();

      let filterData =
        result?.matchDetails?.filter(
          (singleMatch) => singleMatch.matchDetailsMap
        ) || [];

      setMatchData(filterData);
    } catch (err) {
      console.error("Failed to fetch match data:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-tr from-gray-800 via-gray-900 to-black text-white
      pt-20 sm:pt-24 md:pt-28 lg:pt-32
      px-3 sm:px-4 md:px-6 lg:px-8
      pb-6 sm:pb-8 md:pb-10 lg:pb-12">
      
      {/* Container with responsive grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-3 sm:gap-4 md:gap-5 lg:gap-6
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          
          {/* Loading State */}
          {loading && (
            <div className="col-span-full flex justify-center items-center py-12">
              <h1 className="text-lg sm:text-xl md:text-2xl text-green-400 animate-pulse">
                Loading matches...
              </h1>
            </div>
          )}

          {/* Match Cards */}
          {matchData.map((data, index) =>
            data.matchDetailsMap.match.map((singleMatch, i) => (
              <Link
                key={`${index}-${i}`}
                to={`/match/${singleMatch.matchInfo.matchId}/team1/${singleMatch.matchInfo.team1.teamId}/team2/${singleMatch.matchInfo.team2.teamId}`}
                className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded-3xl"
              >
                <div className="border border-white/20 bg-white/10 backdrop-blur-lg shadow-lg rounded-3xl
                  h-full min-h-[120px] sm:min-h-[140px] md:min-h-[160px] lg:min-h-[180px]
                  p-3 sm:p-4 md:p-5 lg:p-6
                  flex flex-col justify-center
                  transition-all duration-300 ease-in-out
                  hover:scale-105 hover:bg-white/15 hover:border-white/30 hover:shadow-xl
                  active:scale-95
                  group-focus-visible:scale-105 group-focus-visible:bg-white/15">
                  
                  <h1 className="font-bold mb-1 sm:mb-2
                    text-sm sm:text-base md:text-lg lg:text-xl
                    leading-tight">
                    {singleMatch.matchInfo.team1.teamSName} vs{" "}
                    {singleMatch.matchInfo.team2.teamSName}
                  </h1>

                  <h2 className="text-green-300 mb-1 sm:mb-2
                    text-xs sm:text-sm md:text-base
                    font-medium">
                    {singleMatch.matchInfo.status}
                  </h2>
                  
                  <h3 className="text-gray-400
                    text-xs sm:text-sm md:text-base
                    opacity-80">
                    {data.matchDetailsMap.key}
                  </h3>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
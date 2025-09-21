import { useEffect, useState } from "react";

function Table() {
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    const url =
      "https://cricbuzz-cricket.p.rapidapi.com/stats/v1/series/7607/points-table";
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key":
          " f193003404msh609660b79db23bep1242bdjsn6d0a22f1d56b",
        "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      setTableData(result.pointsTable[0].pointsTableInfo);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-500 text-white
      pt-20 sm:pt-24 md:pt-28 lg:pt-32
      px-3 sm:px-4 md:px-6 lg:px-8
      pb-6 sm:pb-8 md:pb-10 lg:pb-12">
      
      {/* Main Container */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          
          {/* Title */}
          <h1 className="font-semibold text-center
            text-xl sm:text-2xl md:text-3xl lg:text-4xl
            text-green-400 drop-shadow-lg">
            Points Table
          </h1>

          {/* Loading State */}
          {loading && (
            <div className="flex justify-center items-center py-12">
              <h2 className="text-lg sm:text-xl md:text-2xl text-green-400 animate-pulse">
                Loading points table...
              </h2>
            </div>
          )}

          {/* Table Container */}
          {!loading && (
            <div className="w-full overflow-x-auto rounded-xl shadow-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <table className="min-w-full text-left">
                
                {/* Table Header */}
                <thead>
                  <tr className="bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 text-white border-b border-gray-500">
                    <th className="font-bold sticky left-0 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700
                      px-2 sm:px-3 md:px-4 lg:px-6
                      py-2 sm:py-3 md:py-4
                      text-xs sm:text-sm md:text-base lg:text-lg
                      min-w-[120px] sm:min-w-[150px] md:min-w-[180px]">
                      Team
                    </th>
                    <th className="font-bold text-center
                      px-1 sm:px-2 md:px-3 lg:px-4
                      py-2 sm:py-3 md:py-4
                      text-xs sm:text-sm md:text-base lg:text-lg
                      min-w-[40px] sm:min-w-[50px] md:min-w-[60px]">
                      P
                    </th>
                    <th className="font-bold text-center
                      px-1 sm:px-2 md:px-3 lg:px-4
                      py-2 sm:py-3 md:py-4
                      text-xs sm:text-sm md:text-base lg:text-lg
                      min-w-[40px] sm:min-w-[50px] md:min-w-[60px]">
                      W
                    </th>
                    <th className="font-bold text-center
                      px-1 sm:px-2 md:px-3 lg:px-4
                      py-2 sm:py-3 md:py-4
                      text-xs sm:text-sm md:text-base lg:text-lg
                      min-w-[40px] sm:min-w-[50px] md:min-w-[60px]">
                      L
                    </th>
                    <th className="font-bold text-center
                      px-1 sm:px-2 md:px-3 lg:px-4
                      py-2 sm:py-3 md:py-4
                      text-xs sm:text-sm md:text-base lg:text-lg
                      min-w-[45px] sm:min-w-[55px] md:min-w-[65px]">
                      NR
                    </th>
                    <th className="font-bold text-center
                      px-1 sm:px-2 md:px-3 lg:px-4
                      py-2 sm:py-3 md:py-4
                      text-xs sm:text-sm md:text-base lg:text-lg
                      min-w-[50px] sm:min-w-[60px] md:min-w-[70px]">
                      Pts
                    </th>
                    <th className="font-bold text-center
                      px-1 sm:px-2 md:px-3 lg:px-4
                      py-2 sm:py-3 md:py-4
                      text-xs sm:text-sm md:text-base lg:text-lg
                      min-w-[60px] sm:min-w-[70px] md:min-w-[80px]">
                      NRR
                    </th>
                    <th className="font-bold text-center
                      px-1 sm:px-2 md:px-3 lg:px-4
                      py-2 sm:py-3 md:py-4
                      text-xs sm:text-sm md:text-base lg:text-lg
                      min-w-[80px] sm:min-w-[100px] md:min-w-[120px]">
                      Form
                    </th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                  {tableData.map((team, index) => (
                    <tr
                      key={team.teamId}
                      className={`border-b border-gray-700/50 transition-all duration-300
                        hover:bg-gradient-to-r hover:from-white/5 hover:via-white/10 hover:to-white/5
                        hover:shadow-lg hover:border-gray-500
                        ${index % 2 === 0 ? 'bg-white/5' : 'bg-transparent'}`}
                    >
                      {/* Team Name & Logo */}
                      <td className="sticky left-0 bg-inherit
                        px-2 sm:px-3 md:px-4 lg:px-6
                        py-2 sm:py-3 md:py-4">
                        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                          <img
                            src={`https://www.cricbuzz.com/a/img/v1/i1/c${team.teamImageId}/i.jpg`}
                            alt={team.teamName}
                            className="rounded-full object-cover flex-shrink-0
                              w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10"
                          />
                          <span className="font-medium truncate
                            text-xs sm:text-sm md:text-base lg:text-lg">
                            {team.teamName}
                          </span>
                        </div>
                      </td>

                      {/* Matches Played */}
                      <td className="text-center font-medium
                        px-1 sm:px-2 md:px-3 lg:px-4
                        py-2 sm:py-3 md:py-4
                        text-xs sm:text-sm md:text-base lg:text-lg">
                        {team.matchesPlayed}
                      </td>

                      {/* Wins */}
                      <td className="text-center font-medium text-green-400
                        px-1 sm:px-2 md:px-3 lg:px-4
                        py-2 sm:py-3 md:py-4
                        text-xs sm:text-sm md:text-base lg:text-lg">
                        {team.matchesWon}
                      </td>

                      {/* Losses */}
                      <td className="text-center font-medium text-red-400
                        px-1 sm:px-2 md:px-3 lg:px-4
                        py-2 sm:py-3 md:py-4
                        text-xs sm:text-sm md:text-base lg:text-lg">
                        {team.matchesLost}
                      </td>

                      {/* No Result */}
                      <td className="text-center font-medium text-gray-400
                        px-1 sm:px-2 md:px-3 lg:px-4
                        py-2 sm:py-3 md:py-4
                        text-xs sm:text-sm md:text-base lg:text-lg">
                        {team.noRes}
                      </td>

                      {/* Points */}
                      <td className="text-center font-bold text-amber-400
                        px-1 sm:px-2 md:px-3 lg:px-4
                        py-2 sm:py-3 md:py-4
                        text-xs sm:text-sm md:text-base lg:text-lg">
                        {team.points}
                      </td>

                      {/* Net Run Rate */}
                      <td className="text-center font-medium
                        px-1 sm:px-2 md:px-3 lg:px-4
                        py-2 sm:py-3 md:py-4
                        text-xs sm:text-sm md:text-base lg:text-lg">
                        {team.nrr}
                      </td>

                      {/* Form */}
                      <td className="px-1 sm:px-2 md:px-3 lg:px-4
                        py-2 sm:py-3 md:py-4">
                        <div className="flex gap-1 sm:gap-2 flex-wrap justify-center">
                          {team.form.map((f, i) => (
                            <span
                              key={i}
                              className={`rounded-full font-bold text-white transition-all duration-200 hover:scale-110
                                px-1.5 sm:px-2 md:px-2.5 lg:px-3
                                py-0.5 sm:py-1 md:py-1.5
                                text-xs sm:text-sm md:text-base
                                ${f === "W" 
                                  ? "bg-green-500 hover:bg-green-400 shadow-lg" 
                                  : f === "L" 
                                  ? "bg-red-500 hover:bg-red-400 shadow-lg" 
                                  : "bg-gray-500 hover:bg-gray-400 shadow-lg"
                                }`}
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Table;
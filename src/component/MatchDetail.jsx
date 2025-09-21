import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import TeamCard from "./TeamCard";

export default function MatchDetail() {
  const { id, teamid1, teamid2 } = useParams();
  const [team1player, setTeam1] = useState({ teamName: "", players: [] });
  const [team2player, setTeam2] = useState({ teamName: "", players: [] });
  const [showTeam, setshowTeam] = useState('team1');
  const [loading, setLoading] = useState(true);

  async function fetchPlayerData(teamId) {
    const url = `https://cricbuzz-cricket.p.rapidapi.com/mcenter/v1/${id}/team/${teamId}`;
    const options = {
      method: 'GET',
      headers: {
        'x-rapidapi-key': ' f193003404msh609660b79db23bep1242bdjsn6d0a22f1d56b',
        'x-rapidapi-host': 'cricbuzz-cricket.p.rapidapi.com'
      }
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      console.log(result);
      return {
        teamId: teamId,
        teamName: `Team:${teamId}`,
        players: result.players?.["playing XI"] || []
      };
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const t1 = await fetchPlayerData(teamid1);
      const t2 = await fetchPlayerData(teamid2);
      setTeam1(t1);
      setTeam2(t2);
      setLoading(false);
    }
    loadData();
  }, [id, teamid1, teamid2]);

  return (
    <div className="min-h-screen bg-gradient-to-bl from-black via-gray-800 to-gray-400 text-white
      pt-20 sm:pt-24 md:pt-28 lg:pt-32
      px-3 sm:px-4 md:px-6 lg:px-8
      pb-6 sm:pb-8 md:pb-10 lg:pb-12">
      
      {/* Main Container */}
      <div className="max-w-6xl mx-auto">
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <h1 className="text-lg sm:text-xl md:text-2xl text-green-400 animate-pulse">
              Loading team details...
            </h1>
          </div>
        )}

        {!loading && (
          <div className="flex flex-col items-center">
            {/* Team Selection Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 md:gap-6 mb-6 sm:mb-8 md:mb-10 lg:mb-12
              w-full sm:w-auto">
              
              <button 
                className={`transition-all duration-300 ease-in-out font-semibold rounded-3xl
                  px-4 sm:px-6 md:px-8 lg:px-10
                  py-2 sm:py-3 md:py-4
                  text-sm sm:text-base md:text-lg lg:text-xl
                  w-full sm:w-auto min-w-[120px] sm:min-w-[140px] md:min-w-[160px]
                  ${showTeam === 'team1' 
                    ? "bg-amber-400 text-black shadow-lg scale-105 hover:bg-amber-300" 
                    : "bg-gray-600 text-white hover:bg-gray-500 hover:scale-102"
                  }
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800
                  active:scale-95`}
                onClick={() => {
                  setshowTeam("team1");
                }}
              >
                Team {teamid1}
              </button>
              
              <button 
                className={`transition-all duration-300 ease-in-out font-semibold rounded-3xl
                  px-4 sm:px-6 md:px-8 lg:px-10
                  py-2 sm:py-3 md:py-4
                  text-sm sm:text-base md:text-lg lg:text-xl
                  w-full sm:w-auto min-w-[120px] sm:min-w-[140px] md:min-w-[160px]
                  ${showTeam === 'team2' 
                    ? "bg-amber-400 text-black shadow-lg scale-105 hover:bg-amber-300" 
                    : "bg-gray-600 text-white hover:bg-gray-500 hover:scale-102"
                  }
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800
                  active:scale-95`}
                onClick={() => {
                  setshowTeam("team2");
                }}
              >
                Team {teamid2}
              </button>
            </div>

            {/* Team Card Container */}
            <div className="w-full flex justify-center">
              <div className="transition-all duration-500 ease-in-out transform">
                {showTeam === 'team1' ? (
                  <TeamCard team={team1player} />
                ) : (
                  <TeamCard team={team2player} />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
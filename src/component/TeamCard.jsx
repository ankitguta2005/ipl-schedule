function TeamCard({ team }) {
  return (
    <div className="w-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-800 rounded-3xl
      p-3 sm:p-4 md:p-6 lg:p-8
      shadow-2xl border border-gray-600/30">
      
      {/* Loading/Empty State */}
      {team.players.length === 0 ? (
        <div className="flex justify-center items-center min-h-[200px] sm:min-h-[250px] md:min-h-[300px]">
          <p className="text-gray-300 text-center
            text-base sm:text-lg md:text-xl lg:text-2xl
            font-medium animate-pulse">
            Loading players data...
          </p>
        </div>
      ) : (
        <>
          {/* Team Header */}
          <div className="mb-4 sm:mb-6 md:mb-8">
            <h1 className="text-center font-bold text-green-400
              text-lg sm:text-xl md:text-2xl lg:text-3xl
              drop-shadow-lg">
              Playing XI
            </h1>
          </div>

          {/* Players Grid */}
          <div className="grid gap-3 sm:gap-4 md:gap-5 lg:gap-6
            grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6
            justify-items-center">
            
            {team.players.map((player) => (
              <div
                key={player.id}
                className="group relative bg-gradient-to-b from-gray-700 to-gray-800 
                  border border-gray-600/50 rounded-2xl shadow-lg
                  transition-all duration-300 ease-in-out
                  hover:scale-105 hover:shadow-xl hover:border-gray-500 hover:from-gray-600 hover:to-gray-700
                  active:scale-95
                  flex flex-col items-center justify-center
                  w-full max-w-[150px] sm:max-w-[160px] md:max-w-[180px] lg:max-w-[200px]
                  aspect-[3/4]
                  p-2 sm:p-3 md:p-4 lg:p-5">
                
                {/* Captain Badge */}
                {player.captain && (
                  <div className="absolute -top-2 -right-2 z-10
                    bg-yellow-400 text-black rounded-full
                    w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8
                    flex items-center justify-center
                    text-xs sm:text-sm md:text-base
                    font-bold shadow-lg
                    animate-pulse">
                    C
                  </div>
                )}
                
                {/* Player Image */}
                <div className="relative mb-2 sm:mb-3 md:mb-4">
                  <img
                    src={`https://www.cricbuzz.com/a/img/v1/i1/c${player.faceImageId}/player.jpg`}
                    alt={player.name}
                    className="rounded-full object-cover border-2 border-gray-500
                      group-hover:border-green-400 transition-colors duration-300
                      w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20
                      shadow-lg"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiM0QjVTNjMiLz4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMCIgcj0iMyIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJtNyAyMC42NjJjMC0zLjMxIDIuNjktNiA2LTZzNiAyLjY5IDYgNnYxLjMzOGgtMTJ6IiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=';
                    }}
                  />
                </div>

                {/* Player Name */}
                <h2 className={`text-center font-bold leading-tight mb-1 sm:mb-2
                  text-xs sm:text-sm md:text-base lg:text-lg
                  ${player.captain ? "text-yellow-400" : "text-emerald-400"}
                  group-hover:text-white transition-colors duration-300`}>
                  <span className="block truncate">
                    {player.fullName.split(' ')[0]}
                  </span>
                  <span className="block truncate text-xs sm:text-sm md:text-sm lg:text-base">
                    {player.fullName.split(' ').slice(1).join(' ')}
                  </span>
                  {player.captain && (
                    <span className="block text-xs sm:text-sm md:text-sm lg:text-base font-normal text-yellow-300">
                      (Captain)
                    </span>
                  )}
                </h2>

                {/* Player Role */}
                <p className="text-gray-400 text-center font-medium
                  text-xs sm:text-sm md:text-sm lg:text-base
                  group-hover:text-gray-300 transition-colors duration-300
                  truncate w-full">
                  {player.role}
                </p>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default TeamCard;
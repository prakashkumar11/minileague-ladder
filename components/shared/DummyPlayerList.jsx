// "use client";

// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Badge } from "@/components/ui/badge";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { fetchGradebars } from "@/redux/slices/gradebarSlice";

// export default function DummyPlayerList({ ladderId }) {
//   const dispatch = useDispatch();
//   const [searchTerm, setSearchTerm] = useState("");

//   const players = useSelector(
//     (state) => state.player?.players?.[ladderId]?.data || []
//   );
//   const preset = useSelector((state) => state.gradebar?.preset || 10);
//   const gradebarDetails = useSelector(
//     (state) => state.gradebar?.gradebarDetails || []
//   );
//   const ladderDetails = useSelector(
//     (state) => state.player?.players?.[ladderId]?.ladderDetails || null
//   );

//   useEffect(() => {
//     if (ladderId) {
//       dispatch(fetchLeaderboard({ ladder_id: ladderId }));
//       dispatch(fetchGradebars(ladderId));
//     }
//   }, [ladderId, dispatch]);

//   const filteredPlayers = players
//     .filter((p) =>
//       p.name?.toLowerCase().includes(searchTerm.toLowerCase())
//     )
//     .sort((a, b) => a.rank - b.rank);

//   const generateGrades = (playersArr, gradebarDetails, preset) => {
//     if (!playersArr || playersArr.length === 0) return [];

//     const out = [];
//     let startIndex = 0;
//     const groupSize = Number(preset) || 10;

//     while (startIndex < playersArr.length) {
//       const groupPlayers = playersArr.slice(startIndex, startIndex + groupSize);

//       const gradeIdx = Math.floor(startIndex / groupSize);
//       const gradeLabel =
//         gradebarDetails?.[gradeIdx]?.gradebar_name || `SECTION ${gradeIdx + 1}`;

//       out.push({
//         label: gradeLabel,
//         players: groupPlayers,
//       });

//       startIndex += groupSize;
//     }
//     return out;
//   };

//   const grades = generateGrades(filteredPlayers, gradebarDetails, preset);

//   return (
//     <div>

//       {/* Ladder Title */}
//       {ladderDetails && (
//         <div className="py-4 text-center sm:text-start px-4">
//           <h2 className="text-2xl font-bold text-white">
//             {ladderDetails.name}
//           </h2>
//           <p className="text-gray-200 text-md border-b-2 border-amber-500 py-1 font-semibold">
//             Admin Details: {ladderDetails.admin_name} ({ladderDetails.admin_phone})
//           </p>
//         </div>
//       )}

//       {grades.length === 0 ? (
//         <p className="text-center text-gray-500">No players found</p>
//       ) : (
//         <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 px-2 pr-3">
//           {grades.map((grade, index) => (
//             <div key={index} className="mb-4">
//               <div className="flex items-center gap-4 mb-3 sticky top-0 backdrop-blur-md z-10">
//                 <Badge className="bg-red-600 rounded-md py-2 px-6 text-md font-semibold uppercase">
//                   {grade.label}
//                 </Badge>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
//                 {grade.players.map((player) => (
//                   <div
//                     key={player.id}
//                     className="relative flex flex-col gap-2 rounded-md shadow-md py-3 px-4 bg-green-400"
//                   >
//                     <div className="flex items-center gap-4">
//                       <span className="font-bold">{player.rank}</span>
//                       <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center overflow-hidden">
//                         <img
//                           src={
//                             player.image
//                               ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}`
//                               : `./logo.jpg`
//                           }
//                           alt={player.name}
//                           className="w-full h-full object-cover"
//                         />
//                       </div>
//                       <div className="flex-1">
//                         <p className="font-semibold text-gray-900 truncate">
//                           {player.name}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// ===============================27-11-25===============================

// "use client";
// import Image from "next/image";
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { fetchGradebars } from "@/redux/slices/gradebarSlice";
// import Logo from "@/public/logo.jpg";
// export default function DummyPlayerList({ ladderId }) {
//   const dispatch = useDispatch();
//   const [searchTerm, setSearchTerm] = useState("");
//   const ladderType = useSelector(
//     (state) => state.player?.players[ladderId]?.ladderDetails?.type
//   );
//   const players = useSelector(
//     (state) => state.player?.players?.[ladderId]?.data || []
//   );
//   const preset = useSelector((state) => state.gradebar?.preset || 10);
//   const gradebarDetails = useSelector(
//     (state) => state.gradebar?.gradebarDetails || []
//   );
//   const ladderDetails = useSelector(
//     (state) => state.player?.players?.[ladderId]?.ladderDetails || null
//   );
//   useEffect(() => {
//     if (ladderId) {
//       dispatch(fetchLeaderboard({ ladder_id: ladderId, type: ladderType }));
//       dispatch(fetchGradebars(ladderId));
//     }
//   }, [ladderId, dispatch]);
//   const filteredPlayers = players
//     .filter((p) => p.name?.toLowerCase().includes(searchTerm.toLowerCase()))
//     .sort((a, b) => a.rank - b.rank);
//   const generateGrades = (playersArr, gradebarDetails, preset) => {
//     if (!playersArr || playersArr.length === 0) return [];
//     const out = [];
//     let startIndex = 0;
//     const groupSize = Number(preset) || 10;
//     while (startIndex < playersArr.length) {
//       const groupPlayers = playersArr.slice(startIndex, startIndex + groupSize);
//       const gradeIdx = Math.floor(startIndex / groupSize);
//       const gradeLabel =
//         gradebarDetails?.[gradeIdx]?.gradebar_name ||
//         `Minileague ${gradeIdx + 1}`;
//       out.push({
//         label: gradeLabel,
//         players: groupPlayers,
//       });
//       startIndex += groupSize;
//     }
//     return out;
//   };
//   const grades = generateGrades(filteredPlayers, gradebarDetails, preset);
//   return (
//     <div>
//       {/* Ladder Title */}
//       {ladderDetails && (
//         <div className="py-4 text-center sm:text-start px-4">
//           <h2 className="text-2xl font-bold text-white">
//             {ladderDetails.name}
//           </h2>
//           <p className="text-gray-200 text-md border-b-2 border-amber-500 py-1 font-semibold">
//             Admin Details: {ladderDetails.admin_name} (
//             {ladderDetails.admin_phone})
//           </p>
//         </div>
//       )}
//       {/* Search input */}
//       <div className="mb-6 px-4">
//         <input
//           type="text"
//           placeholder="Search players..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full rounded-md border border-gray-600 bg-[#223848] text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4eb0a2]"
//         />
//       </div>
//       {grades.length === 0 ? (
//         <p className="text-center text-gray-500">No players found</p>
//       ) : (
//         <div className="space-y-8 sm:px-4 md:px-4 ">
//           {grades.map((grade, index) => (
//             <div key={index}>
//               {/* Section header */}
//               <div className="mb-3 sticky top-0 bg-[#223848] px-4 py-2 rounded-lg shadow-lg text-xl text-white font-bold tracking-wide z-10">
//                 {grade.label}
//               </div>
//               {/* Players List */}
//               <div className="space-y-3">
//                 {grade.players.map((player, pidx) => {
//                   const playerImageUrl = player.image
//                     ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${
//                         player.image
//                       }?t=${Date.now()}`
//                     : Logo;
//                   return (
//                     <div
//                       key={player.id || pidx}
//                       className="flex flex-col sm:flex-row items-center sm:items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans cursor-default sm:px-4 sm:py-3"
//                       style={{
//                         background: "#223848",
//                         border: "2px solid #4eb0a2",
//                       }}
//                     >
//                       <div className="flex w-full items-center mb-2 sm:mb-0 sm:w-auto">
//                         {/* Rank circle */}
//                         <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#48aaa8] border-2 border-white text-lg sm:text-2xl font-bold text-white mr-2 shrink-0">
//                           {player.rank || pidx + 1}
//                         </div>
//                         {/* Avatar */}
//                         <div className="w-8 h-8 sm:w-10 sm:h-10 mx-1 ring-2 ring-[#15252f] overflow-hidden rounded shrink-0">
//                           <Image
//                             src={playerImageUrl}
//                             alt={player.name}
//                             className="object-cover w-full h-full rounded"
//                             width={40}
//                             height={40}
//                             unoptimized
//                             priority={false}
//                           />
//                         </div>
//                         {/* Info */}
//                         <div className="px-1 flex-1 min-w-0">
//                           <div className="text-white text-sm sm:text-base font-semibold leading-tight break-words sm:truncate">
//                             {player.name || "N/A"}
//                           </div>
//                           <div className="text-[#d4e5e8] text-xs break-words sm:truncate">
//                             {player.phone || "N/A"}
//                           </div>
//                         </div>
//                       </div>
//                       {/* Score Boxes with actual points (Only for winlose ladderType) */}
//                       {ladderType !== "best3" && (
//                         <div className="w-full sm:w-auto mt-1 flex items-center justify-between">
//                           <div className="flex flex-col gap-0">
//                             {/* Header row */}
//                             <div className="flex flex-row flex-nowrap overflow-x-auto gap-1 mb-1 max-w-full scrollbar-thin scrollbar-thumb-[#7ea1af] justify-start">
//                               {(() => {
//                                 const groupSize = Number(preset) || 7;
//                                 const sectionStartRank =
//                                   Math.floor((player.rank - 1) / groupSize) *
//                                     groupSize +
//                                   1;

//                                 const currentSectionRanks = Array.from(
//                                   { length: groupSize },
//                                   (_, i) => sectionStartRank + i
//                                 );

//                                 return currentSectionRanks.map((headerRank) => (
//                                   <div
//                                     key={headerRank}
//                                     className="w-6 h-5 sm:w-8 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold text-white rounded bg-[#28495e] border border-[#4eb0a2]"
//                                   >
//                                     {headerRank}
//                                   </div>
//                                 ));
//                               })()}
//                             </div>
//                             {/* Points row */}

//                             <div className="flex gap-1 overflow-x-auto">
//                               {Array.from(
//                                 { length: Number(preset) || 6 },
//                                 (_, boxIdx) => {
//                                   const groupSize = Number(preset) || 6;

//                                   // ✅ Correct section starting rank
//                                   const sectionStartRank =
//                                     Math.floor((player.rank - 1) / groupSize) *
//                                       groupSize +
//                                     1;

//                                   // ✅ Actual global rank for this box
//                                   const actualRank = sectionStartRank + boxIdx;

//                                   // ✅ Match with API response correctly
//                                   const found = player.result_details?.find(
//                                     (item) =>
//                                       Number(item.rank) === Number(actualRank)
//                                   );

//                                   return (
//                                     <div
//                                       key={boxIdx}
//                                       className={`w-6 h-6 sm:w-8 sm:h-7 flex items-center justify-center border-b-2 rounded font-bold ${
//                                         found
//                                           ? "bg-white text-[#092733] border-[#7ea1af]"
//                                           : "bg-[#7ea1af] bg-opacity-50 border-[#528189] text-xs"
//                                       }`}
//                                     >
//                                       {found ? found.point : ""}
//                                     </div>
//                                   );
//                                 }
//                               )}
//                             </div>
//                           </div>
//                           {/* Total Points */}
//                           <div className="ml-2 w-14 sm:w-16 text-center flex-shrink-0 flex flex-col items-center">
//                             <span className="bg-[#1b4542] text-[#fdf7c3] px-2 sm:px-3 py-1 rounded-full font-extrabold text-lg sm:text-xl border border-white mb-1">
//                               {player.total_point || 0}
//                             </span>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }












// ========================= new changes ui 04-12-2025 ===============
"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
import { fetchGradebars } from "@/redux/slices/gradebarSlice";
import Logo from "@/public/logo.jpg";

const PlayerCard = ({ player, rank, ladderType, preset }) => {
  const playerImageUrl = player.image
    ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${
        player.image
      }?t=${Date.now()}`
    : Logo;


  return (
    <div
      className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans cursor-default sm:px-4 sm:py-3`}
      style={{
        background: "#223848",
        border: "2px solid #4eb0a2",
      }}
    >
      {/* LEFT CONTENT */}
      <div className="flex-1">
        <div className="flex w-full items-center mb-2">
          <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#48aaa8] border-2 border-white text-lg sm:text-2xl font-bold text-white mr-2 shrink-0">
            {rank}
          </div>

          <div className="flex-1 min-w-0">
            <div className="text-white text-sm sm:text-base font-semibold truncate">
              {player?.name || "N/A"}
            </div>
            <div className="text-[#d4e5e8] text-xs truncate">
              {player?.phone || "N/A"}
            </div>
          </div>

          <div className="ml-2 w-14 sm:w-16 text-center flex-shrink-0">
            <span className="bg-[#1b4542] text-[#fdf7c3] px-2 sm:px-3 py-1 rounded-full font-extrabold text-lg sm:text-xl border border-white">
              {player.total_point || 0}
            </span>
          </div>
        </div>

        {/* SCORE BOXES */}
        {ladderType !== "best3" && (
          <div className="mt-1">
            <div className="flex gap-1 mb-1 overflow-x-auto">
              {(() => {
                const groupSize = Number(preset) || 6;
                const sectionStartRank =
                  Math.floor((player.rank - 1) / groupSize) * groupSize + 1;

                const currentSectionRanks = Array.from(
                  { length: groupSize },
                  (_, i) => sectionStartRank + i
                );

                return currentSectionRanks.map((headerRank) => (
                  <div
                    key={headerRank}
                    className="w-6 h-5 sm:w-8 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold text-white rounded bg-[#28495e] border border-[#4eb0a2]"
                  >
                    {headerRank}
                  </div>
                ));
              })()}
            </div>

            <div className="flex gap-1 overflow-x-auto">
              {Array.from({ length: Number(preset) || 6 }, (_, boxIdx) => {
                const groupSize = Number(preset) || 6;

                // ✅ Correct section starting rank
                const sectionStartRank =
                  Math.floor((player.rank - 1) / groupSize) * groupSize + 1;

                // ✅ Actual global rank for this box
                const actualRank = sectionStartRank + boxIdx;

                // ✅ Match with API response correctly
                const found = player.result_details?.find(
                  (item) => Number(item.rank) === Number(actualRank)
                );

                return (
                  <div
                    key={boxIdx}
                    className={`w-6 h-6 sm:w-8 sm:h-7 flex items-center justify-center border-b-2 rounded font-bold ${
                      found
                        ? "bg-white text-[#092733] border-[#7ea1af]"
                        : "bg-[#7ea1af] bg-opacity-50 border-[#528189] text-xs"
                    }`}
                  >
                    {found ? found.point : ""}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ✅ RIGHT ALIGNED AVATAR */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center ml-3 shrink-0">
        <Image
          src={playerImageUrl}
          alt={player.name}
          width={96}
          height={96}
          className="object-cover w-full h-full rounded"
          unoptimized
        />
      </div>
    </div>
  );
};

export default function DummyPlayerList({ ladderId }) {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const ladderType = useSelector(
    (state) => state.player?.players[ladderId]?.ladderDetails?.type
  );
  const players = useSelector(
    (state) => state.player?.players?.[ladderId]?.data || []
  );
  const preset = useSelector((state) => state.gradebar?.preset || 10);
  const gradebarDetails = useSelector(
    (state) => state.gradebar?.gradebarDetails || []
  );
  const ladderDetails = useSelector(
    (state) => state.player?.players?.[ladderId]?.ladderDetails || null
  );

  useEffect(() => {
    if (ladderId) {
      dispatch(fetchLeaderboard({ ladder_id: ladderId, type: ladderType }));
      dispatch(fetchGradebars(ladderId));
    }
  }, [ladderId, dispatch]);

  const filteredPlayers = players
    .filter((p) => p.name?.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => a.rank - b.rank);

  const generateGrades = (playersArr, gradebarDetails, preset) => {
    if (!playersArr || playersArr.length === 0) return [];
    const out = [];
    let startIndex = 0;
    const groupSize = Number(preset) || 10;
    while (startIndex < playersArr.length) {
      const groupPlayers = playersArr.slice(startIndex, startIndex + groupSize);
      const gradeIdx = Math.floor(startIndex / groupSize);
      const gradeLabel =
        gradebarDetails?.[gradeIdx]?.gradebar_name ||
        `Minileague ${gradeIdx + 1}`;
      out.push({
        label: gradeLabel,
        players: groupPlayers,
      });
      startIndex += groupSize;
    }
    return out;
  };

  const grades = generateGrades(filteredPlayers, gradebarDetails, preset);

  return (
    <div>
      {/* Ladder Title */}
      {ladderDetails && (
        <div className="py-4 text-center sm:text-start px-4">
          <h2 className="text-2xl font-bold text-white">
            {ladderDetails.name}
          </h2>
          <p className="text-gray-200 text-md border-b-2 border-amber-500 py-1 font-semibold">
            Admin Details: {ladderDetails.admin_name} (
            {ladderDetails.admin_phone})
          </p>
        </div>
      )}
      
      {/* Search input */}
      <div className="mb-6 px-4">
        <input
          type="text"
          placeholder="Search players..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-md border border-gray-600 bg-[#223848] text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4eb0a2]"
        />
      </div>

      {grades.length === 0 ? (
        <p className="text-center text-gray-500">No players found</p>
      ) : (
        <div className="space-y-8 sm:px-4 md:px-4 ">
          {grades.map((grade, index) => (
            <div key={index}>
              {/* Section header */}
              <div className="mb-3 sticky top-0 bg-[#223848] px-4 py-2 rounded-lg shadow-lg text-xl text-white font-bold tracking-wide z-10">
                {grade.label}
              </div>
              
              {/* Players List */}
              <div className="space-y-3">
                {grade.players.map((player, pidx) => (
                  <PlayerCard
                    key={player.id || pidx}
                    player={player}
                    rank={player.rank || pidx + 1}
                    ladderType={ladderType}
                    preset={preset}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

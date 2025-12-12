

// "use client";
// import Image from "next/image";
// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchLeaderboard,
//   setSelectedPlayer,
// } from "@/redux/slices/leaderboardSlice";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { EditPlayer } from "./EditPlayer";
// import { Skeleton } from "@/components/ui/skeleton";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { fetchUserProfile } from "@/redux/slices/profileSlice";
// import { useRouter, useSearchParams } from "next/navigation";
// import { fetchGradebars } from "@/redux/slices/gradebarSlice";
// import Logo from "@/public/logo.jpg";

// /* ✅ TOP COMPONENTS */
// import PlayerSearchInput from "./PlayerSearchInput";
// import LadderLinkPanel from "./LadderLinkPanel";

// /* ================= PLAYER CARD ================= */
// const PlayerCard = ({
//   player,
//   rank,
//   canEdit,
//   isAllowed,
//   ladderType,
//   isBlank,
//   onEdit,
// }) => {
//   if (isBlank) {
//     return (
//       <div
//         className="flex items-center min-h-[20vh] justify-center px-2 py-2 mb-3 rounded-lg shadow cursor-not-allowed sm:px-4 sm:py-3"
//         style={{ background: "#223848", border: "2px dashed #4eb0a2" }}
//       />
//     );
//   }

//   const playerImageUrl = player?.image
//     ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}?t=${Date.now()}`
//     : Logo;

//   const preset = useSelector((state) => state.gradebar?.preset || 6);

//   return (
//     <div
//       onClick={() => {
//         if (!isAllowed || !canEdit) return;
//         onEdit(player);
//       }}
//       className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans ${
//         isAllowed && canEdit
//           ? "cursor-pointer hover:bg-[#143238]"
//           : "opacity-70 cursor-not-allowed"
//       } sm:px-4 sm:py-3`}
//       style={{ background: "#223848", border: "2px solid #4eb0a2" }}
//     >
//       <div className="flex-1">
//         <div className="flex w-full items-center mb-2">
//           <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#48aaa8] border-2 border-white text-lg sm:text-2xl font-bold text-white mr-2">
//             {rank}
//           </div>

//           <div className="flex-1 min-w-0">
//             <div className="text-white text-sm sm:text-base font-semibold truncate">
//               {player?.name || "N/A"}
//             </div>
//             <div className="text-[#d4e5e8] text-xs truncate">
//               {player?.phone || "N/A"}
//             </div>
//           </div>

//           <div className="ml-2 w-14 sm:w-16 text-center">
//             <span className="bg-[#1b4542] text-[#fdf7c3] px-2 sm:px-3 py-1 rounded-full font-extrabold text-lg sm:text-xl border border-white">
//               {player?.total_point || 0}
//             </span>
//           </div>
//         </div>

//         {(ladderType === "bestof5" || ladderType === "minileague") && (
//           <div className="flex flex-col gap-1 overflow-x-auto">
//             <div className="flex gap-1">
//               {Array.from({ length: preset }, (_, i) => (
//                 <div
//                   key={i}
//                   className="w-6 h-4 sm:w-8 sm:h-5 flex items-center justify-center text-[10px] sm:text-xs font-bold text-white opacity-80"
//                 >
//                   {i + 1}
//                 </div>
//               ))}
//             </div>

//             <div className="flex gap-1">
//               {Array.from({ length: preset }, (_, boxIdx) => {
//                 const groupSize = preset;
//                 const sectionStartRank =
//                   Math.floor((player.rank - 1) / groupSize) * groupSize +
//                   1;
//                 const actualRank = sectionStartRank + boxIdx;

//                 const found = player.result_details?.find(
//                   (item) => Number(item.rank) === Number(actualRank)
//                 );

//                 return (
//                   <div
//                     key={boxIdx}
//                     className={`w-6 h-6 sm:w-8 sm:h-7 flex items-center justify-center border-b-2 rounded font-bold ${
//                       found
//                         ? "bg-white text-[#092733] border-[#7ea1af]"
//                         : "bg-[#7ea1af] bg-opacity-50 border-[#528189] text-xs"
//                     }`}
//                   >
//                     {found ? found.point : ""}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//       </div>

//       <div className="w-20 h-20 sm:w-24 sm:h-24 ml-3">
//         <Image
//           src={playerImageUrl}
//           alt={player?.name}
//           width={96}
//           height={96}
//           className="object-cover w-full h-full rounded"
//           unoptimized
//         />
//       </div>
//     </div>
//   );
// };

// /* ================= MAIN COMPONENT ================= */
// const PlayersLists1 = () => {
//   const router = useRouter();
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladderId = searchParams.get("ladder_id");

//   const user = useSelector((state) => state.user?.user);
//   const subscription = useSelector((state) => state.user?.subscription);
//   const leaderboardState = useSelector((state) => state.player);
//   const miniLeagueState = useSelector((state) => state.minileague);
//   const gradebarState = useSelector((state) => state.gradebar);

//   // const urlType = searchParams.get("type");
//   // const ladderTypeRedux = useSelector((state) => state.ladder?.data?.type);
//   // const ladderType = urlType || ladderTypeRedux;

//   const ladderType = useSelector((state)=> state.player.players[ladderId].ladderDetails.type)

//   console.log("ladder type : ", ladderType)

//   /* ================= SOURCE OF PLAYERS ================= */
//   const playersNormal = leaderboardState?.players?.[ladderId]?.data || [];
//   const miniPlayers = miniLeagueState?.players || [];

//   const activePlayers =
//     ladderType === "minileague" ? miniPlayers : playersNormal;

//   const activeGradebars =
//     ladderType === "minileague"
//       ? miniLeagueState?.gradebars
//       : gradebarState?.gradebarDetails || [];

//   /* ----------------------------------------------------- */

//   const [allowedUsers, setAllowedUsers] = useState(10);
//   const [loadingPlayers, setLoadingPlayers] = useState(true);
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedPlayerLocal, setSelectedPlayerLocal] = useState(null);
//   const [groupSize] = useState(6);
//   const [searchQuery, setSearchQuery] = useState("");
//   const isRefreshingRef = useRef(false);

//   /* ================= Subscription Limit ================= */
//   useEffect(() => {
//     if (subscription) {
//       const expiry = new Date(subscription?.subscription_expired_date);
//       setAllowedUsers(
//         expiry > new Date()
//           ? 10 + Number(subscription?.no_of_users || 0)
//           : 10
//       );
//     }
//   }, [subscription]);

//   /* ================= User Profile ================= */
//   useEffect(() => {
//     if (user?.id) dispatch(fetchUserProfile(user.id));
//   }, [user]);

//   /* ================= MAIN REFRESH HANDLER ================= */
//   const refreshLeaderboard = useCallback(async () => {
//     if (!ladderId || isRefreshingRef.current) return;

//     isRefreshingRef.current = true;
//     setLoadingPlayers(true);

//     try {
//       /* 🎯 IF TYPE = MINILEAGUE → ONLY FETCH MINILEAGUE */
//       if (ladderType === "minileague") {
//         await dispatch(fetchMiniLeague({ ladder_id: ladderId, type: "minileague" }));
//       }
//       /* 🎯 IF TYPE = BESTOF5 → ONLY NORMAL LEADERBOARD APIs */
//       else if (ladderType === "bestof5") {
//         await Promise.all([
//           dispatch(fetchGradebars(ladderId)),
//           dispatch(fetchLeaderboard({ ladder_id: ladderId, type: "best5" })),
//         ]);
//       }
//     } finally {
//       setLoadingPlayers(false);
//       isRefreshingRef.current = false;
//     }
//   }, [ladderId, ladderType, dispatch]);

//   useEffect(() => {
//     refreshLeaderboard();
//   }, [refreshLeaderboard]);

//   /* ================= Edit ================= */
//   const handleEditPlayer = (player) => {
//     dispatch(setSelectedPlayer(player));
//     setSelectedPlayerLocal(player);
//     setIsOpen(true);
//   };

//   /* ================= SEARCH FILTER ================= */
//   const filteredPlayers = searchQuery
//     ? activePlayers.filter((p) =>
//         p?.name?.toLowerCase().includes(searchQuery.toLowerCase())
//       )
//     : activePlayers;

//   /* ================= GROUPING ================= */
//   const generateGrades = (arr) => {
//     const out = [];
//     for (let i = 0; i < arr.length; i += groupSize) {
//       out.push({
//         label: activeGradebars?.[i / groupSize]?.gradebar_name || `Section`,
//         players: arr.slice(i, i + groupSize),
//       });
//     }
//     return out;
//   };

//   const grades = generateGrades(filteredPlayers);

//   return (
//     <div className="space-y-6">

//       <div className="space-y-4">
//         <PlayerSearchInput
//           value={searchQuery}
//           onChange={(val) => setSearchQuery(val)}
//         />
//         <LadderLinkPanel ladderId={ladderId} />
//       </div>

//       <ToastContainer />

//       {loadingPlayers ? (
//         Array.from({ length: 6 }).map((_, i) => (
//           <Skeleton key={i} className="h-16 w-full" />
//         ))
//       ) : (
//         grades.map((section, idx) => (
//           <div key={idx}>
//             <div className="bg-[#143238] text-white px-3 py-2 rounded mb-2 font-bold">
//               {section.label}
//             </div>

//             {section.players.map((player, pidx) => {
//               const globalIndex = idx * groupSize + pidx;
//               const isAllowed = globalIndex < allowedUsers;
//               const canEdit =
//                 user?.user_type === "admin" ||
//                 user?.id === player?.user_id;

//               return (
//                 <PlayerCard
//                   key={player.id}
//                   player={player}
//                   rank={player.rank || globalIndex + 1}
//                   isAllowed={isAllowed}
//                   canEdit={canEdit}
//                   ladderType={ladderType}
//                   onEdit={handleEditPlayer}
//                 />
//               );
//             })}

//             {section.players.length > 0 && <PlayerCard isBlank />}
//           </div>
//         ))
//       )}

//       {isOpen && (
//         <EditPlayer
//           open={isOpen}
//           player={selectedPlayerLocal}
//           onClose={() => {
//             setIsOpen(false);
//             setSelectedPlayerLocal(null);
//           }}
//         />
//       )}
//     </div>
//   );
// };

// export default PlayersLists1;




















// ====================== 06-12-2025

"use client";
import React from "react";
import { useSelector } from "react-redux";

/* ========== IMPORT TWO SEPARATE COMPONENTS ========== */

import { useSearchParams } from "next/navigation";
import MinileagueMovePlayerBox from "./MinileagueMovePlayerBox";
import Best5MovePlayerBox from "./Best5MovePlayerBox";

const MovePlayerBox = () => {

  const searchParams = useSearchParams();
  const ladderId = searchParams.get("ladder_id");


  // ✅ 1️⃣ Player slice se type (Best5 case)
  const playerLadderType = useSelector(
    (state) => state.player?.players?.[ladderId]?.ladderDetails?.type
  );

  // ✅ 2️⃣ Minileague slice se type (Minileague case)
  const miniLeagueLadderType = useSelector(
    (state) => state.minileague?.ladderDetails?.type
  );

  // ✅ 3️⃣ FINAL MERGED TYPE (automatic detection)
  const ladderType = playerLadderType || miniLeagueLadderType;

  /* ========== RENDER ACCORDING TO TYPE ========== */
  if (ladderType === "minileague") {
    return <MinileagueMovePlayerBox />;
  }

  if (ladderType === "best5") {
    return <Best5MovePlayerBox />;
  }

  return (
    <div className="text-center text-white py-20 text-xl">
      Invalid ladder type / No data found.
    </div>
  );
};

export default MovePlayerBox;

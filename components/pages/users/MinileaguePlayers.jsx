
// "use client";
// import Image from "next/image";
// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { setSelectedPlayer } from "@/redux/slices/leaderboardSlice";

// import { MinileagueEditPlayer } from "@/components/shared/MinileagueEditPlayer";
// import { Skeleton } from "@/components/ui/skeleton";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { fetchUserProfile } from "@/redux/slices/profileSlice";
// import { useSearchParams } from "next/navigation";
// import Logo from "@/public/logo.jpg";
// import PlayerSearchInput from "../players/PlayerSearchInput";
// import LadderLink from "@/components/shared/LadderLink";

// const PlayerCard = ({ player, rank, canEdit, isAllowed, isBlank, onEdit, groupSize }) => {
//   if (isBlank) {
//     return (
//       <div className="flex items-center min-h-[18vh] justify-center px-2 py-2 mb-3 rounded-lg shadow"
//         style={{ background: "#223848", border: "2px dashed #4eb0a2" }}
//       />
//     );
//   }

//   const playerImageUrl = player?.image
//     ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}`
//     : Logo;

//   const sectionStartRank = Math.floor((rank - 1) / groupSize) * groupSize + 1;
//   const currentSectionRanks = Array.from({ length: groupSize }, (_, i) => sectionStartRank + i);

//   return (
//     <div onClick={() => { if (!isAllowed || !canEdit) return; onEdit(player); }}
//       className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans ${
//         isAllowed && canEdit ? "cursor-pointer hover:bg-[#143238]" : "opacity-70 cursor-not-allowed"
//       }`}
//       style={{ background: "#223848", border: "2px solid #4eb0a2" }}
//     >
//       <div className="flex-1">
//         <div className="flex w-full items-center mb-2">
//           <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#48aaa8] border-2 border-white text-lg font-bold text-white mr-2">
//             {rank}
//           </div>
//           <div className="flex-1 min-w-0">
//             <div className="text-white text-sm font-semibold truncate">{player?.name || "N/A"}</div>
//             <div className="text-[#d4e5e8] text-xs truncate">{player?.phone || "N/A"}</div>
//           </div>
//           <div className="ml-2 w-14 text-center">
//             <span className="bg-[#1b4542] text-[#fdf7c3] px-3 py-1 rounded-full font-extrabold text-lg border border-white">
//               {player?.total_point || 0}
//             </span>
//           </div>
//         </div>

//         <div className="flex gap-1 mb-1 overflow-x-auto">
//           {currentSectionRanks.map((r) => (
//             <div key={r} className="w-7 h-6 flex items-center justify-center text-xs text-white rounded bg-[#28495e] border border-[#4eb0a2]">
//               {r}
//             </div>
//           ))}
//         </div>

//         <div className="flex gap-1 overflow-x-auto">
//           {currentSectionRanks.map((r) => {
//             const found = player.result_details?.find((i) => Number(i.rank) === Number(r));
//             return <div key={r} className={`w-7 h-7 flex items-center justify-center rounded font-bold border ${
//               found ? "bg-white text-black border-[#7ea1af]" : "bg-[#7ea1af]/50 border-[#528189]"
//             }`}>{found?.point || ""}</div>;
//           })}
//         </div>
//       </div>

//       <div className="w-20 h-20 ml-3">
//         <Image src={playerImageUrl} alt={player?.name} width={80} height={80} className="object-cover rounded" unoptimized />
//       </div>
//     </div>
//   );
// };

// const MinileaguePlayers = ({ ladderId }) => {
//   const dispatch = useDispatch();
 

//   const user = useSelector((state) => state.user?.user);
//   const subscription = useSelector((state) => state.user?.subscription);
//   const sectionedPlayers = useSelector((state) => state.minileague?.data) || [];

//   const [allowedUsers, setAllowedUsers] = useState(10);
//   const [loadingPlayers, setLoadingPlayers] = useState(true);
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedPlayerLocal, setSelectedPlayerLocal] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const isRefreshingRef = useRef(false);

//   const totalSlots = 7;

//   useEffect(() => {
//     if (subscription) {
//       const expiry = new Date(subscription?.subscription_expired_date);
//       setAllowedUsers(expiry > new Date() ? 10 + Number(subscription?.no_of_users || 0) : 10);
//     }
//   }, [subscription]);

//   useEffect(() => { if (user?.id) dispatch(fetchUserProfile(user.id)); }, [user]);

//   const refreshLeaderboard = useCallback(async () => {
//     if (!ladderId || isRefreshingRef.current) return;
//     isRefreshingRef.current = true;
//     setLoadingPlayers(true);
//     try { await dispatch(fetchMiniLeague({ ladder_id: ladderId })); } 
//     finally { setLoadingPlayers(false); isRefreshingRef.current = false; }
//   }, [ladderId, dispatch]);

//   useEffect(() => { refreshLeaderboard(); }, [refreshLeaderboard]);


//   const handleEditPlayer = useCallback((player) => {
//   console.log("🎯 Original player:", player);
  
//   // ✅ MORE ROBUST section finding
//   let sectionIndex = -1;
//   for (let i = 0; i < sectionedPlayers.length; i++) {
//     const users = sectionedPlayers[i]?.users_record || sectionedPlayers[i]?.users || [];
//     if (users.some(p => Number(p.id) === Number(player.id))) {
//       sectionIndex = i;
//       break;
//     }
//   }
  
//   const playerWithSection = {
//     ...player,
//     sectionIndex: sectionIndex >= 0 ? sectionIndex : 0,
//     ladder_id: Number(ladderId)
//   };
  
//   console.log("🎯 Player with CONFIRMED section:", playerWithSection);
//   dispatch(setSelectedPlayer(playerWithSection));
//   setSelectedPlayerLocal(playerWithSection);
//   setIsOpen(true);
// }, [sectionedPlayers, ladderId, dispatch]);


//   const finalSections = sectionedPlayers.map((sec) => {
//     const filteredPlayers = searchQuery
//       ? sec?.users_record?.filter((p) =>
//           p?.name?.toLowerCase().includes(searchQuery.toLowerCase())
//         )
//       : sec?.users_record || [];

//     const blankCount = Math.max(0, totalSlots - filteredPlayers.length);

//     return {
//       label: sec?.section,
//       players: filteredPlayers,
//       blankCount,
//     };
//   });

//   return (
//     <div className="space-y-6">
//       <PlayerSearchInput value={searchQuery} onChange={setSearchQuery} />
//       <ToastContainer />

//       {loadingPlayers ? (
//         Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)
//       ) : finalSections.length === 0 ? (
//         <div className="text-center text-white py-10">No players found</div>
//       ) : finalSections.map((section, idx) => (
//         <div key={idx}>
//           <div className="bg-[#143238] text-white px-3 py-2 rounded mb-2 font-bold">{section.label}</div>

//           {section.players.map((player, pidx) => {
//             const globalIndex = idx * totalSlots + pidx;
//             const isAllowed = globalIndex < allowedUsers;
//             const canEdit = user?.user_type === "admin" || user?.id === player?.user_id;
//             return (
//               <PlayerCard 
//                 key={player.id} 
//                 player={player} 
//                 rank={player.rank || globalIndex + 1} 
//                 isAllowed={isAllowed} 
//                 canEdit={canEdit} 
//                 groupSize={totalSlots} 
//                 onEdit={handleEditPlayer}
//               />
//             );
//           })}

//           {Array.from({ length: section.blankCount }).map((_, i) => <PlayerCard key={`blank-${i}`} isBlank />)}
//         </div>
//       ))}

//       <MinileagueEditPlayer
//         open={isOpen}
//         currentId={selectedPlayerLocal?.id}
//         onClose={() => {
//           setIsOpen(false);
//           setSelectedPlayerLocal(null);
//         }}
//         setLoading={() => {}}
//       />
//     </div>
//   );
// };

// export default MinileaguePlayers;












// ====================================== minileague for user ==============

// "use client";
// import Image from "next/image";
// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { setSelectedPlayer } from "@/redux/slices/leaderboardSlice";
// import { MinileagueEditPlayer } from "@/components/shared/MinileagueEditPlayer";
// import { Skeleton } from "@/components/ui/skeleton";
// import PlayerSearchInput from "../players/PlayerSearchInput";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import Logo from "@/public/logo1.png";



//  ========================== old code for user =======================
// const PlayerCard = ({ player, rank, canEdit, isAllowed, isBlank, onClick, groupSize }) => {
//   if (isBlank) {
//     return (
//       <div className="flex items-center min-h-[18vh] justify-center px-2 py-2 mb-3 rounded-lg shadow"
//         style={{ background: "#223848", border: "2px dashed #4eb0a2" }}
//       />
//     );
//   }

//   const playerImageUrl = player?.image
//     ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}?t=${Date.now()}`
//     : Logo;

//   const sectionStartRank = Math.floor((rank - 1) / groupSize) * groupSize + 1;
//   const currentSectionRanks = Array.from({ length: groupSize }, (_, i) => sectionStartRank + i);

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.3 }}
//       onClick={onClick}
//       className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans sm:px-4 sm:py-3 ${
//         isAllowed && canEdit
//           ? "cursor-pointer hover:bg-[#143238]"
//           : "opacity-70 cursor-not-allowed"
//       }`}
//       style={{
//         background: "#223848",
//         border: "2px solid #4eb0a2",
//       }}
//     >
//       <div className="flex-1">
//         <div className="flex w-full items-center mb-2">
//           <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#48aaa8] border-2 border-white text-lg sm:text-2xl font-bold text-white mr-2 shrink-0">
//             {rank}
//           </div>
//           <div className="flex-1 min-w-0">
//             <div className="text-white text-sm sm:text-base font-semibold truncate">{player?.name || "N/A"}</div>
//             <div className="text-[#d4e5e8] text-xs truncate">{player?.phone || "N/A"}</div>
//           </div>
//           <div className="ml-2 w-14 sm:w-16 text-center flex-shrink-0">
//             <span className="bg-[#1b4542] text-[#fdf7c3] px-2 sm:px-3 py-1 rounded-full font-extrabold text-lg sm:text-xl border border-white">
//               {player?.total_point || 0}
//             </span>
//           </div>
//         </div>

//         {/* SCORE BOXES - Same as top component */}
//         <div className="mt-1">
//           <div className="flex gap-1 mb-1 overflow-x-auto">
//             {currentSectionRanks.map((headerRank) => (
//               <div
//                 key={headerRank}
//                 className="w-6 h-5 sm:w-8 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold text-white rounded bg-[#28495e] border border-[#4eb0a2]"
//               >
//                 {headerRank}
//               </div>
//             ))}
//           </div>
//           <div className="flex gap-1 overflow-x-auto">
//             {currentSectionRanks.map((r) => {
//               const found = player.result_details?.find((i) => Number(i.rank) === Number(r));
//               return (
//                 <div
//                   key={r}
//                   className={`w-6 h-6 sm:w-8 sm:h-7 flex items-center justify-center border-b-2 rounded font-bold ${
//                     found
//                       ? "bg-white text-[#092733] border-[#7ea1af]"
//                       : "bg-[#7ea1af] bg-opacity-50 border-[#528189] text-xs"
//                   }`}
//                 >
//                   {found ? found.point : ""}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>


      

//       <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center ml-3 shrink-0">
//         <Image
//           src={playerImageUrl}
//           alt={player?.name}
//           width={96}
//           height={96}
//           className="object-cover w-full h-full rounded"
//           unoptimized
//         />
//       </div>
//     </motion.div>
//   );
// };



// ====================== new code for user fix the name and image avatar ========================
// const PlayerCard = ({ player, rank, canEdit, isAllowed, isBlank, onClick, groupSize }) => {
//   if (isBlank) {
//     return (
//       <div
//         className="flex items-center min-h-[18vh] justify-center px-2 py-2 mb-3 rounded-lg shadow"
//         style={{ background: "#223848", border: "2px dashed #4eb0a2" }}
//       />
//     );
//   }

//   const playerImageUrl = player?.image
//     ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}?t=${Date.now()}`
//     : Logo;

//   const sectionStartRank =
//     Math.floor((rank - 1) / groupSize) * groupSize + 1;
//   const currentSectionRanks = Array.from(
//     { length: groupSize },
//     (_, i) => sectionStartRank + i
//   );

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.3 }}
//       onClick={onClick}
//       className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans sm:px-4 sm:py-3 ${
//         isAllowed && canEdit
//           ? "cursor-pointer hover:bg-[#143238]"
//           : "opacity-70 cursor-not-allowed"
//       }`}
//       style={{
//         background: "#223848",
//         border: "2px solid #4eb0a2",
//       }}
//     >
//       {/* ✅ LEFT CONTENT – FIXED OVERFLOW */}
//       <div className="flex-1 min-w-0 overflow-hidden">
//         <div className="flex w-full items-center mb-2 min-w-0">

//           {/* RANK */}
//           <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#48aaa8] border-2 border-white text-lg sm:text-2xl font-bold text-white mr-2 shrink-0">
//             {rank}
//           </div>

//           {/* NAME + PHONE */}
//           <div className="flex-1 min-w-0 overflow-hidden">
//             <div className="text-white text-sm sm:text-base font-semibold truncate max-w-[160px] sm:max-w-[240px]">
//               {player?.name || "N/A"}
//             </div>
//             <div className="text-[#d4e5e8] text-xs truncate">
//               {player?.phone || "N/A"}
//             </div>
//           </div>

//           {/* TOTAL POINT */}
//           <div className="ml-2 w-14 sm:w-16 text-center flex-shrink-0">
//             <span className="bg-[#1b4542] text-[#fdf7c3] px-2 sm:px-3 py-1 rounded-full font-extrabold text-lg sm:text-xl border border-white">
//               {player?.total_point || 0}
//             </span>
//           </div>
//         </div>

//         {/* SCORE BOXES */}
//         <div className="mt-1">
//           <div className="flex gap-1 mb-1 overflow-x-auto">
//             {currentSectionRanks.map((headerRank) => (
//               <div
//                 key={headerRank}
//                 className="w-6 h-5 sm:w-8 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold text-white rounded bg-[#28495e] border border-[#4eb0a2]"
//               >
//                 {headerRank}
//               </div>
//             ))}
//           </div>

//           <div className="flex gap-1 overflow-x-auto">
//             {currentSectionRanks.map((r) => {
//               const found = player.result_details?.find(
//                 (i) => Number(i.rank) === Number(r)
//               );
//               return (
//                 <div
//                   key={r}
//                   className={`w-6 h-6 sm:w-8 sm:h-7 flex items-center justify-center border-b-2 rounded font-bold ${
//                     found
//                       ? "bg-white text-[#092733] border-[#7ea1af]"
//                       : "bg-[#7ea1af] bg-opacity-50 border-[#528189] text-xs"
//                   }`}
//                 >
//                   {found ? found.point : ""}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* ✅ IMAGE – LOCKED, NEVER OVERFLOWS */}
//       <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center ml-3 flex-shrink-0">
//         <Image
//           src={playerImageUrl}
//           alt={player?.name}
//           width={96}
//           height={96}
//           className="object-cover w-full h-full rounded"
//           unoptimized
//         />
//       </div>
//     </motion.div>
//   );
// };


// const MinileaguePlayers = ({ ladderId }) => {
//   const dispatch = useDispatch();
//   const user = useSelector((state) => state.user?.user);
//   const subscription = useSelector((state) => state.user?.subscription);
//   const sectionedPlayers = useSelector((state) => state.minileague?.data) || [];

//   // ✅ SAME STATES AS TOP COMPONENT
//   const [allowedUsers, setAllowedUsers] = useState(10);
//   const [loadingPlayers, setLoadingPlayers] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedPlayerId, setSelectedPlayerId] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [dialogMessage, setDialogMessage] = useState("");
//   const isRefreshingRef = useRef(false);

//   const totalSlots = 7;

//   // ✅ SAME SUBSCRIPTION LOGIC AS TOP COMPONENT
//   useEffect(() => {
//     const baseUsers = 10;
//     if (subscription) {
//       const expiry = new Date(subscription?.subscription_expired_date);
//       const now = new Date();
//       if (expiry > now) {
//         const extraUsers = subscription?.no_of_users ? Number(subscription.no_of_users) : 0;
//         setAllowedUsers(baseUsers + extraUsers);
//       } else {
//         setAllowedUsers(baseUsers);
//       }
//     } else {
//       setAllowedUsers(baseUsers);
//     }
//   }, [subscription]);

//   const refreshLeaderboard = useCallback(async () => {
//     if (!ladderId || isRefreshingRef.current) return;
//     isRefreshingRef.current = true;
//     setLoadingPlayers(true);
//     try {
//       await dispatch(fetchMiniLeague({ ladder_id: ladderId, type: "minileague" }));
//     } finally {
//       setLoadingPlayers(false);
//       isRefreshingRef.current = false;
//     }
//   }, [ladderId, dispatch]);

//   useEffect(() => {
//     refreshLeaderboard();
//   }, [refreshLeaderboard]);

//   // ✅ SAME HANDLE PLAYER CLICK LOGIC AS TOP COMPONENT
//   const handlePlayerClick = (player, globalIndex) => {
//     if (!user) {
//       setDialogMessage("Please login first");
//       setIsDialogOpen(true);
//       return;
//     }

//     const isAdmin = user?.user_type?.toLowerCase() === "admin";
//     const isCurrentUser = String(user?.id) === String(player.id || player.user_id);
//     const isAllowed = globalIndex < allowedUsers || isAdmin;

//     if (!isAllowed) {
//       toast.warning("Upgrade your subscription to access more players.");
//       return;
//     }

//     if (isAdmin || isCurrentUser) {
//       // ✅ Find section for minileague
//       let sectionIndex = -1;
//       for (let i = 0; i < sectionedPlayers.length; i++) {
//         const users = sectionedPlayers[i]?.users_record || sectionedPlayers[i]?.users || [];
//         if (users.some(p => Number(p.id) === Number(player.id || player.user_id))) {
//           sectionIndex = i;
//           break;
//         }
//       }

//       const playerWithSection = {
//         ...player,
//         sectionIndex: sectionIndex >= 0 ? sectionIndex : 0,
//         ladder_id: Number(ladderId)
//       };

//       setSelectedPlayerId(playerWithSection.id || playerWithSection.user_id);
//       dispatch(setSelectedPlayer(playerWithSection));
//       setIsModalOpen(true);
//     } else {
//       setDialogMessage("You can only edit your own profile");
//       setIsDialogOpen(true);
//     }
//   };

//   const finalSections = sectionedPlayers.map((sec) => {
//     const filteredPlayers = searchQuery
//       ? (sec?.users_record || []).filter((p) =>
//           p?.name?.toLowerCase().includes(searchQuery.toLowerCase())
//         )
//       : sec?.users_record || [];

//     const blankCount = Math.max(0, totalSlots - filteredPlayers.length);

//     return {
//       label: sec?.section,
//       players: filteredPlayers,
//       blankCount,
//     };
//   });

//   return (
//     <div className="w-full relative">
//       <ToastContainer position="top-right" autoClose={3000} hideProgressBar />

//       {/* ✅ SEARCH - Same as top */}
//       <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mt-4 px-4">
//         <PlayerSearchInput value={searchQuery} onChange={setSearchQuery} />
//       </div>

//       {/* ✅ LOADING & NO PLAYERS */}
//       {loadingPlayers ? (
//         Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)
//       ) : finalSections.length === 0 ? (
//         <p className="text-gray-500 text-center mt-6">No players found</p>
//       ) : (
//         finalSections.map((section, idx) => (
//           <div key={idx} className="mt-8 px-4">
//             {/* ✅ SECTION HEADER - Same styling */}
//             <div className="mb-3 sticky top-0 bg-[#223848] px-4 py-2 rounded-lg shadow-lg text-xl text-white font-bold tracking-wide z-10">
//               {section.label}
//             </div>

//             <div className="space-y-3">
//               {section.players.map((player, pidx) => {
//                 const globalIndex = idx * totalSlots + pidx;
//                 const canEdit = user?.user_type?.toLowerCase() === "admin" || 
//                                String(user?.id) === String(player.id || player.user_id);
//                 const isAllowed = globalIndex < allowedUsers || canEdit;

//                 return (
//                   <PlayerCard
//                     key={player.id || pidx}
//                     player={player}
//                     rank={player.rank || globalIndex + 1}
//                     isAllowed={isAllowed}
//                     canEdit={canEdit}
//                     groupSize={totalSlots}
//                     onClick={() => handlePlayerClick(player, globalIndex)}
//                   />
//                 );
//               })}

//               {Array.from({ length: section.blankCount }).map((_, i) => (
//                 <PlayerCard key={`blank-${i}`} isBlank />
//               ))}
//             </div>
//           </div>
//         ))
//       )}

//       {/* ✅ SAME MODAL AS TOP COMPONENT */}
//       {isModalOpen && (
//         <MinileagueEditPlayer
//           open={isModalOpen}
//           currentId={selectedPlayerId}
//           onClose={() => {
//             setIsModalOpen(false);
//             setSelectedPlayerId(null);
//           }}
//           setLoading={() => {}}
//         />
//       )}

//       {/* ✅ SAME DIALOG AS TOP COMPONENT */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="sm:max-w-md w-full">
//           <DialogHeader>
//             <DialogTitle>Notice</DialogTitle>
//           </DialogHeader>
//           <p className="py-2 text-gray-800">{dialogMessage}</p>
//           <DialogFooter>
//             <Button onClick={() => setIsDialogOpen(false)}>OK</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default MinileaguePlayers;

















// ===================================== Minileague user players ====================

"use client";

// import Image from "next/image";
// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { setSelectedPlayer } from "@/redux/slices/leaderboardSlice";
// import { MinileagueEditPlayer } from "@/components/shared/MinileagueEditPlayer";
// import { Skeleton } from "@/components/ui/skeleton";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import PlayerSearchInput from "../players/PlayerSearchInput";

// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import Logo from "@/public/logo1.png";


// =========================



import Image from "next/image";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
import { setSelectedPlayer } from "@/redux/slices/leaderboardSlice";
import { MinileagueEditPlayer } from "@/components/shared/MinileagueEditPlayer";
import { Skeleton } from "@/components/ui/skeleton";
import PlayerSearchInput from "../players/PlayerSearchInput";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Logo from "@/public/logo1.png";



const PlayerCard = ({
  player,
  rank,
  canEdit,
  isAllowed,
  isBlank,
  onClick,
  groupSize,
}) => {
  if (isBlank) {
    return (
      <div
        className="flex items-center min-h-[18vh] justify-center px-2 py-2 mb-3 rounded-lg shadow"
        style={{ background: "#223848", border: "2px dashed #4eb0a2" }}
      />
    );
  }

  const playerImageUrl = player?.image
    ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}?t=${Date.now()}`
    : Logo;

  const sectionStartRank =
    Math.floor((rank - 1) / groupSize) * groupSize + 1;
  const currentSectionRanks = Array.from(
    { length: groupSize },
    (_, i) => sectionStartRank + i
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans sm:px-4 sm:py-3 ${
        isAllowed && canEdit
          ? "cursor-pointer hover:bg-[#143238]"
          : "opacity-70 cursor-not-allowed"
      }`}
      style={{
        background: "#223848",
        border: "2px solid #4eb0a2",
      }}
    >
      {/* LEFT CONTENT */}
      <div className="flex-1 min-w-0 overflow-hidden">
        <div className="flex w-full items-center mb-2 min-w-0">
          {/* RANK */}
          <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#48aaa8] border-2 border-white text-lg sm:text-2xl font-bold text-white mr-2 shrink-0">
            {rank}
          </div>

          {/* NAME + PHONE */}
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="text-white text-sm sm:text-base font-semibold truncate max-w-[160px] sm:max-w-[240px]">
              {player?.name || "N/A"}
            </div>
            <div className="text-[#d4e5e8] text-xs truncate">
              {player?.phone || "N/A"}
            </div>
          </div>

          {/* TOTAL POINT */}
          <div className="ml-2 w-14 sm:w-16 text-center flex-shrink-0">
            <span className="bg-[#1b4542] text-[#fdf7c3] px-2 sm:px-3 py-1 rounded-full font-extrabold text-lg sm:text-xl border border-white">
              {player?.total_point || 0}
            </span>
          </div>
        </div>

        {/* SCORE BOXES */}
        <div className="mt-1">
          <div className="flex gap-1 mb-1 overflow-x-auto">
            {currentSectionRanks.map((headerRank) => (
              <div
                key={headerRank}
                className="w-6 h-5 sm:w-8 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold text-white rounded bg-[#28495e] border border-[#4eb0a2]"
              >
                {headerRank}
              </div>
            ))}
          </div>

          <div className="flex gap-1 overflow-x-auto">
            {currentSectionRanks.map((r) => {
              const found = player.result_details?.find(
                (i) => Number(i.rank) === Number(r)
              );
              return (
                <div
                  key={r}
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
      </div>

      {/* IMAGE */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center ml-3 flex-shrink-0">
        <Image
          src={playerImageUrl}
          alt={player?.name}
          width={96}
          height={96}
          className="object-cover w-full h-full rounded"
          unoptimized
        />
      </div>
    </motion.div>
  );
};

const MinileaguePlayers = ({ ladderId }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user?.user);
  const subscription = useSelector((state) => state.user?.subscription);
  const sectionedPlayers =
    useSelector((state) => state.minileague?.data) || [];

  const [allowedUsers, setAllowedUsers] = useState(10);
  const [loadingPlayers, setLoadingPlayers] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlayerId, setSelectedPlayerId] = useState(null);
  const [selectedSectionIndex, setSelectedSectionIndex] =
    useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const isRefreshingRef = useRef(false);

  const totalSlots = 7;

  // subscription
  useEffect(() => {
    const baseUsers = 10;
    if (subscription) {
      const expiry = new Date(subscription?.subscription_expired_date);
      const now = new Date();
      if (expiry > now) {
        const extraUsers = subscription?.no_of_users
          ? Number(subscription.no_of_users)
          : 0;
        setAllowedUsers(baseUsers + extraUsers);
      } else {
        setAllowedUsers(baseUsers);
      }
    } else {
      setAllowedUsers(baseUsers);
    }
  }, [subscription]);

  const refreshLeaderboard = useCallback(async () => {
    if (!ladderId || isRefreshingRef.current) return;
    isRefreshingRef.current = true;
    setLoadingPlayers(true);
    try {
      await dispatch(
        fetchMiniLeague({ ladder_id: ladderId, type: "minileague" })
      );
    } finally {
      setLoadingPlayers(false);
      isRefreshingRef.current = false;
    }
  }, [ladderId, dispatch]);

  useEffect(() => {
    refreshLeaderboard();
  }, [refreshLeaderboard]);

  const handlePlayerClick = (player, globalIndex, sectionIdx) => {
    if (!user) {
      setDialogMessage("Please login first");
      setIsDialogOpen(true);
      return;
    }

    const isAdmin =
      user?.user_type?.toLowerCase() === "admin";
    const isCurrentUser =
      String(user?.id) ===
      String(player.id || player.user_id);
    const isAllowed = globalIndex < allowedUsers || isAdmin;

    // if (!isAllowed) {
    //   toast.warning(
    //     "Upgrade your subscription to access more players."
    //   );
    //   return;
    // }

    if (isAdmin || isCurrentUser) {
      const normalizedId = Number(player.id || player.user_id);

      const playerWithSection = {
        ...player,
        id: normalizedId,
        sectionIndex: typeof sectionIdx === "number" ? sectionIdx : 0,
        ladder_id: Number(ladderId),
      };

      setSelectedPlayerId(normalizedId);
      setSelectedSectionIndex(playerWithSection.sectionIndex);
      dispatch(setSelectedPlayer(playerWithSection));
      setIsModalOpen(true);
    } else {
      setDialogMessage("You can only edit your own profile");
      setIsDialogOpen(true);
    }
  };

  const finalSections = sectionedPlayers.map((sec) => {
    const filteredPlayers = searchQuery
      ? (sec?.users_record || []).filter((p) =>
          p?.name
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase())
        )
      : sec?.users_record || [];

    const blankCount = Math.max(0, totalSlots - filteredPlayers.length);

    return {
      label: sec?.section,
      players: filteredPlayers,
      blankCount,
    };
  });

  return (
    <div className="w-full relative">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar
      />

      {/* SEARCH */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mt-4 px-4">
        <PlayerSearchInput
          value={searchQuery}
          onChange={setSearchQuery}
        />
      </div>

      {/* LIST */}
      {loadingPlayers ? (
        Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))
      ) : finalSections.length === 0 ? (
        <p className="text-gray-500 text-center mt-6">
          No players found
        </p>
      ) : (
        finalSections.map((section, idx) => (
          <div key={idx} className="mt-8 px-4">
            <div className="mb-3 sticky top-0 bg-[#223848] px-4 py-2 rounded-lg shadow-lg text-xl text-white font-bold tracking-wide z-10">
              {section.label}
            </div>

            <div className="space-y-3">
              {section.players.map((player, pidx) => {
                const globalIndex = idx * totalSlots + pidx;
                const canEdit =
                  user?.user_type?.toLowerCase() ===
                    "admin" ||
                  String(user?.id) ===
                    String(player.id || player.user_id);
                const isAllowed =
                  globalIndex < allowedUsers || canEdit;

                return (
                  <PlayerCard
                    key={player.id || pidx}
                    player={player}
                    rank={player.rank || globalIndex + 1}
                    isAllowed={isAllowed}
                    canEdit={canEdit}
                    groupSize={totalSlots}
                    onClick={() =>
                      handlePlayerClick(
                        player,
                        globalIndex,
                        idx
                      )
                    }
                  />
                );
              })}

              {Array.from({ length: section.blankCount }).map(
                (_, i) => (
                  <PlayerCard key={`blank-${i}`} isBlank />
                )
              )}
            </div>
          </div>
        ))
      )}

      {/* EDIT MODAL */}
      {isModalOpen && selectedPlayerId != null && (
        <MinileagueEditPlayer
          open={isModalOpen}
          currentId={selectedPlayerId}
          sectionIndex={selectedSectionIndex ?? 0}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedPlayerId(null);
            setSelectedSectionIndex(null);
          }}
          setLoading={() => {}}
        />
      )}

      {/* DIALOG */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md w-full">
          <DialogHeader>
            <DialogTitle>Notice</DialogTitle>
          </DialogHeader>
          <p className="py-2 text-gray-800">{dialogMessage}</p>
          <DialogFooter>
            <Button onClick={() => setIsDialogOpen(false)}>
              OK
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MinileaguePlayers;

// "use client";
// import Image from "next/image";
// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { setSelectedPlayer } from "@/redux/slices/leaderboardSlice";
// import { EditPlayer } from "./EditPlayer";
// import { MinileagueEditPlayer } from "./MinileagueEditPlayer";
// import { Skeleton } from "@/components/ui/skeleton";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { fetchUserProfile } from "@/redux/slices/profileSlice";
// import { useSearchParams } from "next/navigation";
// import Logo from "@/public/logo1.png";
// import PlayerSearchInput from "./PlayerSearchInput";
// import LadderLinkPanel from "./LadderLinkPanel";

// // ========================================== new players code ====================================
// const PlayerCard = ({ player, rank, canEdit, isAllowed, isBlank, onEdit, groupSize }) => {
//   if (isBlank) {
//     return (
//       <div
//         className="flex items-center justify-center min-h-[18vh] px-2 py-2 mb-3 rounded-lg shadow"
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
//     <div
//       onClick={() => { if (!isAllowed || !canEdit) return; onEdit(player); }}
//       className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans
//         ${isAllowed && canEdit ? "cursor-pointer hover:bg-[#143238]" : "opacity-70 cursor-not-allowed"}`}
//       style={{ background: "#223848", border: "2px solid #4eb0a2" }}
//     >
//       {/* Left content */}
//       <div className="flex-1 min-w-0">
//         <div className="flex w-full items-center mb-2">
//           {/* Rank Badge */}
//           <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#48aaa8] border-2 border-white text-lg font-bold text-white mr-2 flex-shrink-0">
//             {rank}
//           </div>

//           {/* Name & Phone */}
//           <div className="flex-1 min-w-0">
//             <div className="text-white text-sm font-semibold truncate">{player?.name || "N/A"}</div>
//             <div className="text-[#d4e5e8] text-xs truncate">{player?.phone || "N/A"}</div>
//           </div>

//           {/* Total Points */}
//           <div className="ml-2 w-14 text-center flex-shrink-0">
//             <span className="bg-[#1b4542] text-[#fdf7c3] px-3 py-1 rounded-full font-extrabold text-lg border border-white">
//               {player?.total_point || 0}
//             </span>
//           </div>
//         </div>

//         {/* Section Ranks */}
//         <div className="flex gap-1 mb-1 overflow-x-auto">
//           {currentSectionRanks.map((r) => (
//             <div
//               key={r}
//               className="w-7 h-6 flex items-center justify-center text-xs text-white rounded bg-[#28495e] border border-[#4eb0a2]"
//             >
//               {r}
//             </div>
//           ))}
//         </div>

//         {/* Result Details */}
//         <div className="flex gap-1 overflow-x-auto">
//           {currentSectionRanks.map((r) => {
//             const found = player.result_details?.find((i) => Number(i.rank) === Number(r));
//             return (
//               <div
//                 key={r}
//                 className={`w-7 h-7 flex items-center justify-center rounded font-bold border ${
//                   found ? "bg-white text-black border-[#7ea1af]" : "bg-[#7ea1af]/50 border-[#528189]"
//                 }`}
//               >
//                 {found?.point || ""}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Player Image */}
//       <div className="flex-shrink-0 ml-3 w-20 h-20">
//         <Image
//           src={playerImageUrl}
//           alt={player?.name}
//           width={80}
//           height={80}
//           className="object-cover rounded"
//           unoptimized
//         />
//       </div>
//     </div>
//   );
// };

// const MinileaguePlayers = () => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladderId = searchParams.get("ladder_id");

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
//     try { await dispatch(fetchMiniLeague({ ladder_id: ladderId, type:"minileague" })); }
//     finally { setLoadingPlayers(false); isRefreshingRef.current = false; }
//   }, [ladderId, dispatch]);

//   useEffect(() => { refreshLeaderboard(); }, [refreshLeaderboard]);

//   const handleEditPlayer = useCallback((player) => {

//   //  MORE ROBUST section finding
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


//   // ====================== handle edit section ==============
//    const updateSectionName = async (currentName, updateName) => {
//     try {
//       const res = await axios.post(
//         "https://ne-games.com/leaderBoard/api/user/minileagueupdateGradebarName",
//         null,
//         { params: { ladder_id: ladderId, current_name: currentName, update_name: updateName }, headers: { APPKEY: "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy" } }
//       );
//       const data = res.data;
//       if (data?.status) { refreshLeaderboard(); alert("Section name updated ✅"); } 
//       else alert("Update failed ❌");
//     } catch (error) {
//       console.error("Section Update Error:", error?.response || error);
//       alert("API Error ❌");
//     }
//   };



//   return (
//     <div className="space-y-6">
//       <PlayerSearchInput value={searchQuery} onChange={setSearchQuery} />
//       <LadderLinkPanel ladderId={ladderId} />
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











// ================================ New Minileague section update here =======================

// "use client";
// import Image from "next/image";
// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { setSelectedPlayer } from "@/redux/slices/leaderboardSlice";
// import { EditPlayer } from "./EditPlayer";
// import { MinileagueEditPlayer } from "./MinileagueEditPlayer";
// import { Skeleton } from "@/components/ui/skeleton";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { fetchUserProfile } from "@/redux/slices/profileSlice";
// import { useSearchParams } from "next/navigation";
// import Logo from "@/public/logo1.png";
// import PlayerSearchInput from "./PlayerSearchInput";
// import LadderLinkPanel from "./LadderLinkPanel";

// import axios from "axios";

// // ========================================== new players code ====================================
// const PlayerCard = ({
//   player,
//   rank,
//   canEdit,
//   isAllowed,
//   isBlank,
//   onEdit,
//   groupSize,
// }) => {
//   if (isBlank) {
//     return (
//       <div
//         className="flex items-center justify-center min-h-[18vh] px-2 py-2 mb-3 rounded-lg shadow"
//         style={{ background: "#223848", border: "2px dashed #4eb0a2" }}
//       />
//     );
//   }

//   const playerImageUrl = player?.image
//     ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}`
//     : Logo;

//   const sectionStartRank = Math.floor((rank - 1) / groupSize) * groupSize + 1;
//   const currentSectionRanks = Array.from(
//     { length: groupSize },
//     (_, i) => sectionStartRank + i
//   );

//   return (
//     <div
//       onClick={() => {
//         if (!isAllowed || !canEdit) return;
//         onEdit(player);
//       }}
//       className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans
//         ${
//           isAllowed && canEdit
//             ? "cursor-pointer hover:bg-[#143238]"
//             : "opacity-70 cursor-not-allowed"
//         }`}
//       style={{ background: "#223848", border: "2px solid #4eb0a2" }}
//     >
//       {/* Left content */}
//       <div className="flex-1 min-w-0">
//         <div className="flex w-full items-center mb-2">
//           {/* Rank Badge */}
//           <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#48aaa8] border-2 border-white text-lg font-bold text-white mr-2 flex-shrink-0">
//             {rank}
//           </div>

//           {/* Name & Phone */}
//           <div className="flex-1 min-w-0">
//             <div className="text-white text-sm font-semibold truncate">
//               {player?.name || "N/A"}
//             </div>
//             <div className="text-[#d4e5e8] text-xs truncate">
//               {player?.phone || "N/A"}
//             </div>
//           </div>

//           {/* Total Points */}
//           <div className="ml-2 w-14 text-center flex-shrink-0">
//             <span className="bg-[#1b4542] text-[#fdf7c3] px-3 py-1 rounded-full font-extrabold text-lg border border-white">
//               {player?.total_point || 0}
//             </span>
//           </div>
//         </div>

//         {/* Section Ranks */}
//         <div className="flex gap-1 mb-1 overflow-x-auto">
//           {currentSectionRanks.map((r) => (
//             <div
//               key={r}
//               className="w-7 h-6 flex items-center justify-center text-xs text-white rounded bg-[#28495e] border border-[#4eb0a2]"
//             >
//               {r}
//             </div>
//           ))}
//         </div>

//         {/* Result Details */}
//         <div className="flex gap-1 overflow-x-auto">
//           {currentSectionRanks.map((r) => {
//             const found = player.result_details?.find(
//               (i) => Number(i.rank) === Number(r)
//             );
//             return (
//               <div
//                 key={r}
//                 className={`w-7 h-7 flex items-center justify-center rounded font-bold border ${
//                   found
//                     ? "bg-white text-black border-[#7ea1af]"
//                     : "bg-[#7ea1af]/50 border-[#528189]"
//                 }`}
//               >
//                 {found?.point || ""}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Player Image */}
//       <div className="flex-shrink-0 ml-3 w-20 h-20">
//         <Image
//           src={playerImageUrl}
//           alt={player?.name}
//           width={80}
//           height={80}
//           className="object-cover rounded"
//           unoptimized
//         />
//       </div>
//     </div>
//   );
// };

// const MinileaguePlayers = () => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladderId = searchParams.get("ladder_id");

//   const user = useSelector((state) => state.user?.user);
//   const subscription = useSelector((state) => state.user?.subscription);
//   const sectionedPlayers = useSelector((state) => state.minileague?.data) || [];

//   const [allowedUsers, setAllowedUsers] = useState(10);
//   const [loadingPlayers, setLoadingPlayers] = useState(true);
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedPlayerLocal, setSelectedPlayerLocal] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const isRefreshingRef = useRef(false);

//   // =============== Edit section states ====================
//   const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
//   const [currentSectionName, setCurrentSectionName] = useState("");
//   const [newSectionName, setNewSectionName] = useState("");
//   const [updating, setUpdating] = useState(false);

//   // ================================= Edit section for minileague ======================

//   // const updateSectionName = async (currentName, updateName) => {
//   //   try {
//   //     const res = await fetch(
//   //       `https://ne-games.com/leaderBoard/api/user/minileagueupdateGradebarName?ladder_id=${ladderId}&current_name=${encodeURIComponent(
//   //         currentName
//   //       )}&update_name=${encodeURIComponent(updateName)}`,
//   //       {
//   //         method: "POST",
//   //         headers: {
//   //           APPKEY: "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy",
//   //         },
//   //       }
//   //     );

//   //     const data = await res.json();
//   //     console.log("Update Section API Response:", data);

//   //     if (data?.status) {
//   //       alert("Section name updated successfully");
//   //       refreshLeaderboard(); // dubara data reload
//   //     } else {
//   //       alert("Section update failed");
//   //     }
//   //   } catch (error) {
//   //     console.error("Section Update Error:", error);
//   //   }
//   // };

//   // ========================= new update for axios ==================

//   const updateSectionName = async (currentName, updateName) => {
//     try {
//       const res = await axios.post(
//         "https://ne-games.com/leaderBoard/api/user/minileagueupdateGradebarName",
//         null, // body empty hai kyunki params query me ja rahe hain
//         {
//           params: {
//             ladder_id: ladderId,
//             current_name: currentName,
//             update_name: updateName,
//           },
//           headers: {
//             APPKEY:
//               "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy",
//           },
//         }
//       );

//       const data = res.data;
//       console.log("Update Section API Response:", data);

//       if (data?.status) {
//         alert("Section name updated successfully ✅");
//         refreshLeaderboard(); // reload data
//       } else {
//         alert("Section update failed ❌");
//       }
//     } catch (error) {
//       console.error("Section Update Error:", error?.response || error);
//       alert("API Error ❌");
//     }
//   };

//   const totalSlots = 7;

//   useEffect(() => {
//     if (subscription) {
//       const expiry = new Date(subscription?.subscription_expired_date);
//       setAllowedUsers(
//         expiry > new Date() ? 10 + Number(subscription?.no_of_users || 0) : 10
//       );
//     }
//   }, [subscription]);

//   useEffect(() => {
//     if (user?.id) dispatch(fetchUserProfile(user.id));
//   }, [user]);

//   const refreshLeaderboard = useCallback(async () => {
//     if (!ladderId || isRefreshingRef.current) return;
//     isRefreshingRef.current = true;
//     setLoadingPlayers(true);
//     try {
//       await dispatch(fetchMiniLeague({ ladder_id: ladderId }));
//     } finally {
//       setLoadingPlayers(false);
//       isRefreshingRef.current = false;
//     }
//   }, [ladderId, dispatch]);

//   useEffect(() => {
//     refreshLeaderboard();
//   }, [refreshLeaderboard]);

//   const handleEditPlayer = useCallback(
//     (player) => {
//       //  MORE ROBUST section finding
//       let sectionIndex = -1;
//       for (let i = 0; i < sectionedPlayers.length; i++) {
//         const users =
//           sectionedPlayers[i]?.users_record || sectionedPlayers[i]?.users || [];
//         if (users.some((p) => Number(p.id) === Number(player.id))) {
//           sectionIndex = i;
//           break;
//         }
//       }

//       const playerWithSection = {
//         ...player,
//         sectionIndex: sectionIndex >= 0 ? sectionIndex : 0,
//         ladder_id: Number(ladderId),
//       };

//       dispatch(setSelectedPlayer(playerWithSection));
//       setSelectedPlayerLocal(playerWithSection);
//       setIsOpen(true);
//     },
//     [sectionedPlayers, ladderId, dispatch]
//   );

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
//       <LadderLinkPanel ladderId={ladderId} />
//       <ToastContainer />

//       {loadingPlayers ? (
//         Array.from({ length: 6 }).map((_, i) => (
//           <Skeleton key={i} className="h-16 w-full" />
//         ))
//       ) : finalSections.length === 0 ? (
//         <div className="text-center text-white py-10">No players found</div>
//       ) : (
//         finalSections.map((section, idx) => (
//           <div key={idx}>
//             {/* <div className="bg-[#143238] text-white px-3 py-2 rounded mb-2 font-bold">
//               {section.label}
//             </div> */}

//             <div className="bg-[#143238] text-white px-3 py-2 rounded mb-2 font-bold flex justify-between items-center">
//               <span>{section.label}</span>

//               {user?.user_type === "admin" && (
//                 <button
//                   className="bg-[#4eb0a2] text-black px-2 py-1 rounded text-xs"
//                   onClick={() => {
//                     const newName = prompt("Enter new section name");
//                     if (newName) {
//                       updateSectionName(section.label, newName);
//                     }
//                   }}
//                 >
//                   Edit
//                 </button>
//               )}
//             </div>

//             {section.players.map((player, pidx) => {
//               const globalIndex = idx * totalSlots + pidx;
//               const isAllowed = globalIndex < allowedUsers;
//               const canEdit =
//                 user?.user_type === "admin" || user?.id === player?.user_id;
//               return (
//                 <PlayerCard
//                   key={player.id}
//                   player={player}
//                   rank={player.rank || globalIndex + 1}
//                   isAllowed={isAllowed}
//                   canEdit={canEdit}
//                   groupSize={totalSlots}
//                   onEdit={handleEditPlayer}
//                 />
//               );
//             })}

//             {Array.from({ length: section.blankCount }).map((_, i) => (
//               <PlayerCard key={`blank-${i}`} isBlank />
//             ))}
//           </div>
//         ))
//       )}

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

















// =================== Width section ui minileague =================
// "use client";
// import Image from "next/image";
// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { setSelectedPlayer } from "@/redux/slices/leaderboardSlice";
// import { MinileagueEditPlayer } from "./MinileagueEditPlayer";
// import { Skeleton } from "@/components/ui/skeleton";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { fetchUserProfile } from "@/redux/slices/profileSlice";
// import { useSearchParams } from "next/navigation";
// import Logo from "@/public/logo1.png";
// import PlayerSearchInput from "./PlayerSearchInput";
// import LadderLinkPanel from "./LadderLinkPanel";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import axios from "axios";

// // ========================== Player Card ==========================
// const PlayerCard = ({ player, rank, canEdit, isAllowed, isBlank, onEdit, groupSize }) => {
//   if (isBlank) {
//     return (
//       <div
//         className="flex items-center justify-center min-h-[18vh] px-2 py-2 mb-3 rounded-lg shadow"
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
//     <div
//       onClick={() => { if (!isAllowed || !canEdit) return; onEdit(player); }}
//       className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans
//         ${isAllowed && canEdit ? "cursor-pointer hover:bg-[#143238]" : "opacity-70 cursor-not-allowed"}`}
//       style={{ background: "#223848", border: "2px solid #4eb0a2" }}
//     >
//       <div className="flex-1 min-w-0">
//         <div className="flex w-full items-center mb-2">
//           <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#48aaa8] border-2 border-white text-lg font-bold text-white mr-2 flex-shrink-0">
//             {rank}
//           </div>
//           <div className="flex-1 min-w-0">
//             <div className="text-white text-sm font-semibold truncate">{player?.name || "N/A"}</div>
//             <div className="text-[#d4e5e8] text-xs truncate">{player?.phone || "N/A"}</div>
//           </div>
//           <div className="ml-2 w-14 text-center flex-shrink-0">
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
//             return (
//               <div
//                 key={r}
//                 className={`w-7 h-7 flex items-center justify-center rounded font-bold border ${
//                   found ? "bg-white text-black border-[#7ea1af]" : "bg-[#7ea1af]/50 border-[#528189]"
//                 }`}
//               >
//                 {found?.point || ""}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       <div className="flex-shrink-0 ml-3 w-20 h-20">
//         <Image src={playerImageUrl} alt={player?.name} width={80} height={80} className="object-cover rounded" unoptimized />
//       </div>
//     </div>
//   );
// };

// // ========================== Main Component ==========================
// const MinileaguePlayers = () => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladderId = searchParams.get("ladder_id");

//   const user = useSelector((state) => state.user?.user);
//   const subscription = useSelector((state) => state.user?.subscription);
//   const sectionedPlayers = useSelector((state) => state.minileague?.data) || [];

//   const [allowedUsers, setAllowedUsers] = useState(10);
//   const [loadingPlayers, setLoadingPlayers] = useState(true);
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedPlayerLocal, setSelectedPlayerLocal] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const isRefreshingRef = useRef(false);

//   // ===== Section Modal States =====
//   const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
//   const [currentSectionName, setCurrentSectionName] = useState("");
//   const [newSectionName, setNewSectionName] = useState("");
//   const [updating, setUpdating] = useState(false);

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
//     let sectionIndex = -1;
//     for (let i = 0; i < sectionedPlayers.length; i++) {
//       const users = sectionedPlayers[i]?.users_record || sectionedPlayers[i]?.users || [];
//       if (users.some(p => Number(p.id) === Number(player.id))) { sectionIndex = i; break; }
//     }
//     const playerWithSection = { ...player, sectionIndex: sectionIndex >= 0 ? sectionIndex : 0, ladder_id: Number(ladderId) };
//     dispatch(setSelectedPlayer(playerWithSection));
//     setSelectedPlayerLocal(playerWithSection);
//     setIsOpen(true);
//   }, [sectionedPlayers, ladderId, dispatch]);

//   const updateSectionName = async (currentName, updateName) => {
//     try {
//       const res = await axios.post(
//         "https://ne-games.com/leaderBoard/api/user/minileagueupdateGradebarName",
//         null,
//         { params: { ladder_id: ladderId, current_name: currentName, update_name: updateName }, headers: { APPKEY: "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy" } }
//       );
//       const data = res.data;
//       if (data?.status) { refreshLeaderboard(); alert("Section name updated ✅"); } 
//       else alert("Update failed ❌");
//     } catch (error) {
//       console.error("Section Update Error:", error?.response || error);
//       alert("API Error ❌");
//     }
//   };

//   const finalSections = sectionedPlayers.map((sec) => {
//     const filteredPlayers = searchQuery ? sec?.users_record?.filter((p) => p?.name?.toLowerCase().includes(searchQuery.toLowerCase())) : sec?.users_record || [];
//     const blankCount = Math.max(0, totalSlots - filteredPlayers.length);
//     return { label: sec?.section, players: filteredPlayers, blankCount };
//   });

//   return (
//     <div className="space-y-6">
//       <PlayerSearchInput value={searchQuery} onChange={setSearchQuery} />
//       <LadderLinkPanel ladderId={ladderId} />
//       <ToastContainer />

//       {loadingPlayers ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />) :
//       finalSections.length === 0 ? <div className="text-center text-white py-10">No players found</div> :
//       finalSections.map((section, idx) => (
//         <div key={idx}>
//           {/* Section Header */}
//           <div className="bg-[#143238] text-white px-3 py-2 rounded mb-2 font-bold flex justify-between items-center shadow">
//             <span>{section.label}</span>
//             {user?.user_type === "admin" && (
//               <Button
//                 className="bg-gradient-to-r from-[#4eb0a2] to-[#7fffd4] text-black px-3 py-1 rounded-full text-xs font-semibold hover:scale-105 transition"
//                 onClick={() => { setCurrentSectionName(section.label); setNewSectionName(section.label); setIsSectionModalOpen(true); }}
//               >
//                 ✏️ Rename
//               </Button>
//             )}
//           </div>

//           {section.players.map((player, pidx) => {
//             const globalIndex = idx * totalSlots + pidx;
//             const isAllowed = globalIndex < allowedUsers;
//             const canEdit = user?.user_type === "admin" || user?.id === player?.user_id;
//             return <PlayerCard key={player.id} player={player} rank={player.rank || globalIndex + 1} isAllowed={isAllowed} canEdit={canEdit} groupSize={totalSlots} onEdit={handleEditPlayer} />;
//           })}
//           {Array.from({ length: section.blankCount }).map((_, i) => <PlayerCard key={`blank-${i}`} isBlank />)}
//         </div>
//       ))}

//       <MinileagueEditPlayer open={isOpen} currentId={selectedPlayerLocal?.id} onClose={() => { setIsOpen(false); setSelectedPlayerLocal(null); }} setLoading={() => {}} />

//       {/* Section Rename Modal */}
//       <Dialog open={isSectionModalOpen} onOpenChange={setIsSectionModalOpen}>
//         <DialogContent className="bg-[#0f2a2d] text-white border border-[#4eb0a2] rounded-2xl">
//           <DialogHeader>
//             <DialogTitle className="text-lg font-bold text-[#7fffd4]">Rename Section</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-4 mt-2">
//             <div>
//               <label className="text-xs text-gray-300">Current Name</label>
//               <Input value={currentSectionName} disabled className="bg-[#143238] border-[#4eb0a2] mt-1 text-gray-300" />
//             </div>
//             <div>
//               <label className="text-xs text-gray-300">New Name</label>
//               <Input value={newSectionName} onChange={(e) => setNewSectionName(e.target.value)} className="bg-[#143238] border-[#4eb0a2] mt-1" placeholder="Enter new section name" />
//             </div>
//             <div className="flex justify-end gap-3 pt-2">
//               <Button variant="ghost" onClick={() => setIsSectionModalOpen(false)}>Cancel</Button>
//               <Button disabled={updating} className="bg-[#4eb0a2] text-black hover:bg-[#3c9b90]" onClick={async () => {
//                 if (!newSectionName.trim()) return alert("Enter section name");
//                 setUpdating(true);
//                 await updateSectionName(currentSectionName, newSectionName);
//                 setUpdating(false);
//                 setIsSectionModalOpen(false);
//               }}>
//                 {updating ? "Updating..." : "Update"}
//               </Button>
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default MinileaguePlayers;


















// ================================= Minileague player 12-12-2025 ===================

"use client";

import Image from "next/image";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
import { setSelectedPlayer } from "@/redux/slices/leaderboardSlice";
import { MinileagueEditPlayer } from "./MinileagueEditPlayer";
import { Skeleton } from "@/components/ui/skeleton";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { fetchUserProfile } from "@/redux/slices/profileSlice";
import { useSearchParams } from "next/navigation";
import Logo from "@/public/logo1.png";
import PlayerSearchInput from "./PlayerSearchInput";
import LadderLinkPanel from "./LadderLinkPanel";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";

// ========================== Player Card ==========================
const PlayerCard = ({
  player,
  rank,
  canEdit,
  isAllowed,
  isBlank,
  onEdit,
  groupSize,
}) => {
  if (isBlank) {
    return (
      <div
        className="flex items-center justify-center min-h-[18vh] px-2 py-2 mb-3 rounded-lg shadow"
        style={{ background: "#223848", border: "2px dashed #4eb0a2" }}
      />
    );
  }

  const playerImageUrl = player?.image
    ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}`
    : Logo;

  const sectionStartRank = Math.floor((rank - 1) / groupSize) * groupSize + 1;
  const currentSectionRanks = Array.from(
    { length: groupSize },
    (_, i) => sectionStartRank + i
  );

  return (
    <div
      onClick={() => {
        if (!isAllowed || !canEdit) return;
        onEdit(player);
      }}
      className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans
        ${
          isAllowed && canEdit
            ? "cursor-pointer hover:bg-[#143238]"
            : "opacity-70 cursor-not-allowed"
        }`}
      style={{ background: "#223848", border: "2px solid #4eb0a2" }}
    >
      <div className="flex-1 min-w-0">
        <div className="flex w-full items-center mb-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#48aaa8] border-2 border-white text-lg font-bold text-white mr-2 flex-shrink-0">
            {rank}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-semibold truncate">
              {player?.name || "N/A"}
            </div>
            <div className="text-[#d4e5e8] text-xs truncate">
              {player?.phone || "N/A"}
            </div>
          </div>
          <div className="ml-2 w-14 text-center flex-shrink-0">
            <span className="bg-[#1b4542] text-[#fdf7c3] px-3 py-1 rounded-full font-extrabold text-lg border border-white">
              {player?.total_point || 0}
            </span>
          </div>
        </div>

        <div className="flex gap-1 mb-1 overflow-x-auto">
          {currentSectionRanks.map((r) => (
            <div
              key={r}
              className="w-7 h-6 flex items-center justify-center text-xs text-white rounded bg-[#28495e] border border-[#4eb0a2]"
            >
              {r}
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
                className={`w-7 h-7 flex items-center justify-center rounded font-bold border ${
                  found
                    ? "bg-white text-black border-[#7ea1af]"
                    : "bg-[#7ea1af]/50 border-[#528189]"
                }`}
              >
                {found?.point || ""}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex-shrink-0 ml-3 w-20 h-20">
        <Image
          src={playerImageUrl}
          alt={player?.name}
          width={80}
          height={80}
          className="object-cover rounded"
          unoptimized
        />
      </div>
    </div>
  );
};

// ========================== Main Component ==========================
const MinileaguePlayers = () => {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const ladderId = searchParams.get("ladder_id");

  const user = useSelector((state) => state.user?.user);
  const subscription = useSelector((state) => state.user?.subscription);
  const sectionedPlayers =
    useSelector((state) => state.minileague?.data) || [];

  const [allowedUsers, setAllowedUsers] = useState(10);
  const [loadingPlayers, setLoadingPlayers] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPlayerLocal, setSelectedPlayerLocal] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const isRefreshingRef = useRef(false);

  // ===== Section Modal States =====
  const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
  const [currentSectionName, setCurrentSectionName] = useState("");
  const [newSectionName, setNewSectionName] = useState("");
  const [updating, setUpdating] = useState(false);

  const totalSlots = 7;

  useEffect(() => {
    if (subscription) {
      const expiry = new Date(subscription?.subscription_expired_date);
      setAllowedUsers(
        expiry > new Date()
          ? 10 + Number(subscription?.no_of_users || 0)
          : 10
      );
    }
  }, [subscription]);

  useEffect(() => {
    if (user?.id) dispatch(fetchUserProfile(user.id));
  }, [user, dispatch]);

  const refreshLeaderboard = useCallback(async () => {
    if (!ladderId || isRefreshingRef.current) return;
    isRefreshingRef.current = true;
    setLoadingPlayers(true);
    try {
      await dispatch(fetchMiniLeague({ ladder_id: ladderId }));
    } finally {
      setLoadingPlayers(false);
      isRefreshingRef.current = false;
    }
  }, [ladderId, dispatch]);

  useEffect(() => {
    refreshLeaderboard();
  }, [refreshLeaderboard]);

  // ✅ Section index parent se hi use karo
  const handleEditPlayer = useCallback(
    (player) => {
      const playerWithSection = {
        ...player,
        sectionIndex:
          typeof player.sectionIndex === "number" ? player.sectionIndex : 0,
        ladder_id: Number(ladderId),
      };

      dispatch(setSelectedPlayer(playerWithSection));
      setSelectedPlayerLocal(playerWithSection);
      setIsOpen(true);
    },
    [ladderId, dispatch]
  );

  const updateSectionName = async (currentName, updateName) => {
    try {
      const res = await axios.post(
        "https://ne-games.com/leaderBoard/api/user/minileagueupdateGradebarName",
        null,
        {
          params: {
            ladder_id: ladderId,
            current_name: currentName,
            update_name: updateName,
          },
          headers: {
            APPKEY:
              "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy",
          },
        }
      );
      const data = res.data;
      if (data?.status) {
        refreshLeaderboard();
        alert("Section name updated ✅");
      } else alert("Update failed ❌");
    } catch (error) {
      console.error("Section Update Error:", error?.response || error);
      alert("API Error ❌");
    }
  };

  const finalSections = sectionedPlayers.map((sec) => {
    const filteredPlayers = searchQuery
      ? sec?.users_record?.filter((p) =>
          p?.name?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : sec?.users_record || [];
    const blankCount = Math.max(0, totalSlots - filteredPlayers.length);
    return { label: sec?.section, players: filteredPlayers, blankCount };
  });

  return (
    <div className="space-y-6">
      <PlayerSearchInput value={searchQuery} onChange={setSearchQuery} />
      <LadderLinkPanel ladderId={ladderId} />
      <ToastContainer />

      {loadingPlayers ? (
        Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))
      ) : finalSections.length === 0 ? (
        <div className="text-center text-white py-10">No players found</div>
      ) : (
        finalSections.map((section, idx) => (
          <div key={idx}>
            {/* Section Header */}
            <div className="bg-[#143238] text-white px-3 py-2 rounded mb-2 font-bold flex justify-between items-center shadow">
              <span>{section.label}</span>
              {user?.user_type === "admin" && (
                <Button
                  className="bg-gradient-to-r from-[#4eb0a2] to-[#7fffd4] text-black px-3 py-1 rounded-full text-xs font-semibold hover:scale-105 transition"
                  onClick={() => {
                    setCurrentSectionName(section.label);
                    setNewSectionName(section.label);
                    setIsSectionModalOpen(true);
                  }}
                >
                  ✏️ Rename
                </Button>
              )}
            </div>

            {section.players.map((player, pidx) => {
              const globalIndex = idx * totalSlots + pidx;
              const isAllowed = globalIndex < allowedUsers;
              const canEdit =
                user?.user_type === "admin" || user?.id === player?.user_id;

              return (
                <PlayerCard
                  key={player.id}
                  player={{ ...player, sectionIndex: idx }} // ✅ yahan sectionIndex inject
                  rank={player.rank || globalIndex + 1}
                  isAllowed={isAllowed}
                  canEdit={canEdit}
                  groupSize={totalSlots}
                  onEdit={handleEditPlayer}
                />
              );
            })}

            {Array.from({ length: section.blankCount }).map((_, i) => (
              <PlayerCard key={`blank-${i}`} isBlank />
            ))}
          </div>
        ))
      )}

      <MinileagueEditPlayer
        open={isOpen}
        currentId={selectedPlayerLocal?.id}
        sectionIndex={selectedPlayerLocal?.sectionIndex ?? 0} // ✅ pass to modal
        onClose={() => {
          setIsOpen(false);
          setSelectedPlayerLocal(null);
        }}
        setLoading={() => {}}
      />

      {/* Section Rename Modal */}
      <Dialog open={isSectionModalOpen} onOpenChange={setIsSectionModalOpen}>
        <DialogContent className="bg-[#0f2a2d] text-white border border-[#4eb0a2] rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-[#7fffd4]">
              Rename Section
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <label className="text-xs text-gray-300">Current Name</label>
              <Input
                value={currentSectionName}
                disabled
                className="bg-[#143238] border-[#4eb0a2] mt-1 text-gray-300"
              />
            </div>
            <div>
              <label className="text-xs text-gray-300">New Name</label>
              <Input
                value={newSectionName}
                onChange={(e) => setNewSectionName(e.target.value)}
                className="bg-[#143238] border-[#4eb0a2] mt-1"
                placeholder="Enter new section name"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="ghost"
                onClick={() => setIsSectionModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                disabled={updating}
                className="bg-[#4eb0a2] text-black hover:bg-[#3c9b90]"
                onClick={async () => {
                  if (!newSectionName.trim()) return alert("Enter section name");
                  setUpdating(true);
                  await updateSectionName(currentSectionName, newSectionName);
                  setUpdating(false);
                  setIsSectionModalOpen(false);
                }}
              >
                {updating ? "Updating..." : "Update"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MinileaguePlayers;

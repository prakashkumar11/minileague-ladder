
// // "use client";
// // import Image from "next/image";
// // import React, { useEffect, useState, useRef, useCallback } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import {
// //   fetchLeaderboard,
// //   setSelectedPlayer,
// // } from "@/redux/slices/leaderboardSlice";
// // import { EditPlayer } from "./EditPlayer";
// // import { Skeleton } from "@/components/ui/skeleton";
// // import { toast, ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";
// // import { fetchUserProfile } from "@/redux/slices/profileSlice";
// // import PlayerSearchInput from "./PlayerSearchInput";
// // import LadderLinkPanel from "./LadderLinkPanel";
// // import { useRouter, useSearchParams } from "next/navigation";
// // import { fetchGradebars, resetGradebar } from "@/redux/slices/gradebarSlice";
// // import { paymentPage } from "@/helper/RouteName";
// // import Logo from "@/public/logo.jpg";
// // import { io } from "socket.io-client";


// // //  PlayerCard Component
// // const PlayerCard = ({
// //   player,
// //   rank,
// //   canEdit,
// //   isAllowed,
// //   onSelect,
// //   ladderType,
// //   refreshKey,
// // }) => {
// //   const playerImageUrl = player.image
// //     ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${
// //         player.image
// //       }?t=${Date.now()}`
// //     : Logo;

// //   const groupSize = 6;
// //   const sectionStartRank = Math.floor((rank - 1) / groupSize) * groupSize + 1;
// //   const currentSectionRanks = Array.from(
// //     { length: groupSize },
// //     (_, i) => sectionStartRank + i
// //   );

// //   const preset = useSelector((state) => state.gradebar?.preset || 6);

// //   return (
// //     // new version
// //     <div
// //       onClick={() => {
// //         if (!isAllowed) return onSelect("proDialog");
// //         if (!canEdit) return onSelect("toastWarning");
// //         onSelect("select", player);
// //       }}
// //       className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans ${
// //         isAllowed && canEdit
// //           ? "cursor-pointer hover:bg-[#143238]"
// //           : "opacity-70 cursor-not-allowed"
// //       } sm:px-4 sm:py-3`}
// //       style={{
// //         background: "#223848",
// //         border: "2px solid #4eb0a2",
// //       }}
// //     >
// //       {/* LEFT CONTENT */}
// //       <div className="flex-1">
// //         <div className="flex w-full items-center mb-2">
// //           <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#48aaa8] border-2 border-white text-lg sm:text-2xl font-bold text-white mr-2 shrink-0">
// //             {rank}
// //           </div>

// //           <div className="flex-1 min-w-0">
// //             <div className="text-white text-sm sm:text-base font-semibold truncate">
// //               {player?.name || "N/A"}
// //             </div>
// //             <div className="text-[#d4e5e8] text-xs truncate">
// //               {player?.phone || "N/A"}
// //             </div>
// //           </div>

// //           <div className="ml-2 w-14 sm:w-16 text-center flex-shrink-0">
// //             <span className="bg-[#1b4542] text-[#fdf7c3] px-2 sm:px-3 py-1 rounded-full font-extrabold text-lg sm:text-xl border border-white">
// //               {player.total_point || 0}
// //             </span>
// //           </div>
// //         </div>

// //         {/* SCORE BOXES */}
// //         {ladderType !== "best3" && (
// //           <div className="mt-1">
// //             <div className="flex gap-1 mb-1 overflow-x-auto">
// //               {(() => {
// //                 const groupSize = Number(preset) || 6;
// //                 const sectionStartRank =
// //                   Math.floor((player.rank - 1) / groupSize) * groupSize + 1;

// //                 const currentSectionRanks = Array.from(
// //                   { length: groupSize },
// //                   (_, i) => sectionStartRank + i
// //                 );

// //                 return currentSectionRanks.map((headerRank) => (
// //                   <div
// //                     key={headerRank}
// //                     className="w-6 h-5 sm:w-8 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold text-white rounded bg-[#28495e] border border-[#4eb0a2]"
// //                   >
// //                     {headerRank}
// //                   </div>
// //                 ));
// //               })()}
// //             </div>

// //             {/* <div className="flex gap-1 overflow-x-auto">
// //               {Array.from({ length: preset || 6 }, (_, boxIdx) => {
// //                 const boxNumber = boxIdx + 1;
// //                 const found = player.result_details?.find(
// //                   (item) => item.rank === boxNumber
// //                 );
// //                 return (
// //                   <div
// //                     key={boxIdx}
// //                     className={`w-6 h-6 sm:w-8 sm:h-7 flex items-center justify-center border-b-2 rounded font-bold ${
// //                       found
// //                         ? "bg-white text-[#092733] border-[#7ea1af]"
// //                         : "bg-[#7ea1af] bg-opacity-50 border-[#528189] text-xs"
// //                     }`}
// //                   >
// //                     {found ? found.point : ""}
// //                   </div>
// //                 );
// //               })}
// //             </div> */}

// //             <div className="flex gap-1 overflow-x-auto">
// //   {Array.from({ length: Number(preset) || 6 }, (_, boxIdx) => {
// //     const groupSize = Number(preset) || 6;

// //     // ✅ Correct section starting rank
// //     const sectionStartRank =
// //       Math.floor((player.rank - 1) / groupSize) * groupSize + 1;

// //     // ✅ Actual global rank for this box
// //     const actualRank = sectionStartRank + boxIdx;

// //     // ✅ Match with API response correctly
// //     const found = player.result_details?.find(
// //       (item) => Number(item.rank) === Number(actualRank)
// //     );

// //     return (
// //       <div
// //         key={boxIdx}
// //         className={`w-6 h-6 sm:w-8 sm:h-7 flex items-center justify-center border-b-2 rounded font-bold ${
// //           found
// //             ? "bg-white text-[#092733] border-[#7ea1af]"
// //             : "bg-[#7ea1af] bg-opacity-50 border-[#528189] text-xs"
// //         }`}
// //       >
// //         {found ? found.point : ""}
// //       </div>
// //     );
// //   })}
// // </div>

// //           </div>
// //         )}

        
// //       </div>

// //       {/* ✅ RIGHT ALIGNED AVATAR */}
// //       <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center ml-3 shrink-0">
// //         <Image
// //           src={playerImageUrl}
// //           alt={player.name}
// //           width={96}
// //           height={96}
// //           className="object-cover w-full h-full rounded"
// //           unoptimized
// //         />
// //       </div>
// //     </div>
// //   );
// // };

// // // Main Players List Component
// // const Best5Players = () => {
// //   const router = useRouter();
// //   const dispatch = useDispatch();
// //   const searchParams = useSearchParams();
// //   const ladderId = searchParams.get("ladder_id");

// //   const user = useSelector((state) => state.user?.user);
// //   const subscription = useSelector((state) => state.user?.subscription);
// //   const {
// //     players,
// //     selectedPlayer,
// //     loading: reduxLoading,
// //   } = useSelector((state) => state.player);
// //   const { gradebarDetails, gradebar } = useSelector((state) => state.gradebar);

// //   const ladderDetails =
// //     useSelector((state) => state.player?.players?.[ladderId]?.ladderDetails) ||
// //     {};
// //   const ladderType = ladderDetails?.type;


// //   const [allowedUsers, setAllowedUsers] = useState(10);
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [loadingPlayers, setLoadingPlayers] = useState(true);
// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [isProDialogOpen, setIsProDialogOpen] = useState(false);
// //   const [localGradebars, setLocalGradebars] = useState([]);
// //   const [groupSize, setGroupSize] = useState(6);
// //   const [refreshKey, setRefreshKey] = useState(0);
// //   const isRefreshingRef = useRef(false);

// //   // Edit section state
// //   const [editIndex, setEditIndex] = useState(null);
// //   const [newName, setNewName] = useState("");
// //   const [editGradebarId, setEditGradebarId] = useState(null);

// //   const playerList = players?.[ladderId]?.data || [];

// //   // check condition
// //   const [isSectionDialogOpen, setIsSectionDialogOpen] = useState(false);

// //   // Subscription logic
// //   useEffect(() => {
// //     const baseUsers = 10;
// //     if (subscription) {
// //       const expiry = new Date(subscription?.subscription_expired_date);
// //       setAllowedUsers(
// //         expiry > new Date()
// //           ? baseUsers + Number(subscription?.no_of_users || 0)
// //           : baseUsers
// //       );
// //     } else setAllowedUsers(baseUsers);
// //   }, [subscription]);

// //   // User profile
// //   useEffect(() => {
// //     if (user?.id) dispatch(fetchUserProfile(user.id));
// //   }, [user?.id, dispatch]);

// //   // Local gradebars
// //   useEffect(() => {
// //     if (Array.isArray(gradebarDetails)) setLocalGradebars(gradebarDetails);
// //     if (gradebar?.preset) setGroupSize(Number(gradebar.preset));
// //   }, [gradebarDetails, gradebar]);

// //   useEffect(() => {
// //     dispatch(setSelectedPlayer(null));
// //   }, [ladderId, dispatch]);

// //   const filteredPlayers = searchQuery
// //     ? playerList.filter((p) =>
// //         p.name?.toLowerCase().includes(searchQuery.toLowerCase())
// //       )
// //     : playerList;

// //   const uniquePlayers = Array.from(
// //     new Map(filteredPlayers.map((p) => [p.id, p])).values()
// //   );

// //   const generateGrades = (playersArr, gradebars = []) => {
// //     const size = Number(groupSize) || 6;
// //     const out = [];
// //     for (let i = 0; i < playersArr.length; i += size) {
// //       const group = playersArr.slice(i, i + size);
// //       const idx = Math.floor(i / size);
// //       const gb = gradebars[idx];
// //       out.push({
// //         label: gb?.gradebar_name || `Minileague ${idx + 1}`,
// //         players: group,
// //         gradebarId: gb?.id ?? `temp-${idx}`,
// //         isFallback: !gb?.id,
// //       });
// //     }
// //     return out;
// //   };

// //   const grades = generateGrades(uniquePlayers, localGradebars);

// //   const refreshLeaderboard = useCallback(async () => {
// //     if (!ladderId || isRefreshingRef.current) return;
// //     isRefreshingRef.current = true;
// //     setLoadingPlayers(true);
// //     setRefreshKey((prev) => prev + 1);

// //     try {
// //       await Promise.all([
// //         dispatch(fetchGradebars(ladderId)),
// //         dispatch(fetchLeaderboard({ ladder_id: ladderId })),
// //       ]);
// //     } catch (error) {
// //       console.error("Refresh failed:", error);
// //     } finally {
// //       setLoadingPlayers(false);
// //       setTimeout(() => (isRefreshingRef.current = false), 1500);
// //     }
// //   }, [ladderId, dispatch]);

// //   useEffect(() => {
// //     if (ladderId) refreshLeaderboard();
// //   }, [ladderId, refreshLeaderboard]);

// //   const handlePurchase = () => router.push(paymentPage);

// //   const handleUpdateSection = async () => {
// //     if (!newName.trim()) return toast.error("Name required");
// //     if (!editGradebarId) return toast.error("Invalid Gradebar ID");

// //     try {
// //       if (String(editGradebarId).startsWith("temp-")) {
// //         const res = await fetch(
// //           "https://ne-games.com/leaderBoard/api/user/creategradeBar",
// //           {
// //             method: "POST",
// //             headers: {
// //               "Content-Type": "application/json",
// //               appkey:
// //                 "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy",
// //             },
// //             body: JSON.stringify({
// //               user_id: user?.id,
// //               ladder_id: ladderId,
// //               preset: groupSize,
// //               gradebar_name: newName.trim(),
// //             }),
// //           }
// //         );
// //         const data = await res.json();
// //         if (data?.status === 200)
// //           toast.success("Gradebar created successfully!");
// //         else toast.error(data?.message || "Failed to create gradebar");
// //       } else {
// //         const res = await fetch(
// //           "https://ne-games.com/leaderBoard/api/user/updateGradebarName",
// //           {
// //             method: "POST",
// //             headers: {
// //               "Content-Type": "application/json",
// //               APPKEY:
// //                 "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy",
// //             },
// //             body: JSON.stringify({
// //               gradebar_details_id: editGradebarId,
// //               name: newName.trim(),
// //             }),
// //           }
// //         );
// //         const data = await res.json();
// //         if (data?.success) toast.success("Updated Successfully");
// //         else toast.error(data?.message || "Update failed");
// //       }
// //     } catch (err) {
// //       toast.error("Server error");
// //     } finally {
// //       setEditIndex(null);
// //       setEditGradebarId(null);
// //       refreshLeaderboard();
// //     }
// //   };

// //   const handlePresetChange = async (value) => {
// //     setGroupSize(value);
// //     if (!ladderId || !user?.id) return;
// //     try {
// //       await dispatch(
// //         resetGradebar({
// //           user_id: user.id,
// //           ladder_id: ladderId,
// //           gradebar_id: gradebar?.id,
// //           preset: value,
// //           gradebar_name: "Minileague",
// //         })
// //       ).unwrap();
// //     } catch (err) {
// //       console.error(err);
// //       toast.error("Failed to reset gradebar!");
// //     }
// //   };

// //   return (
// //     <div id="print-section" className="space-y-6 relative" key={refreshKey}>
// //       <ToastContainer position="top-right" autoClose={3000} hideProgressBar />

// //       {/* Edit Sections UI */}
// //       <div className="mb-6 flex justify-between items-center sm:flex-row sm:items-center gap-3 bg-gradient-to-r from-gray-900 to-cyan-900 p-4 rounded-xl shadow-lg border border-teal-600">
// //         <label
// //           htmlFor="groupSize"
// //           className="text-white font-bold text-lg sm:text-xl"
// //         >
// //           Edit Sections:
// //         </label>
// //         <select
// //           id="groupSize"
// //           value={groupSize}
// //           onChange={(e) => handlePresetChange(Number(e.target.value))}
// //           className="px-8 py-2 rounded-lg border border-white/40 bg-white/10 text-white font-semibold backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all"
// //         >
// //           {[1, 2, 3, 4, 5, 6, 7].map((size) => (
// //             <option key={size} value={size} className="text-black">
// //               {size}
// //             </option>
// //           ))}
// //         </select>
// //       </div>

// //       {/* Ladder link + search */}
// //       <div className="flex flex-col mb-10 gap-3 sm:flex-col md:flex-row md:items-center md:gap-2 md:justify-between">
// //         {user?.user_type?.toLowerCase() === "admin" && ladderId && (
// //           <LadderLinkPanel ladderId={ladderId} />
// //         )}
// //         <div className="w-full text-white md:w-[40%]">
// //           {playerList.length > 0 && (
// //             <PlayerSearchInput value={searchQuery} onChange={setSearchQuery} />
// //           )}
// //         </div>
// //       </div>

// //       {/* Loading */}
// //       {loadingPlayers || reduxLoading ? (
// //         <div>
// //           {Array.from({ length: 7 }).map((_, i) => (
// //             <Skeleton key={i} className="h-16 w-full rounded-md mb-1" />
// //           ))}
// //         </div>
// //       ) : (
// //         <div>
// //           {grades.map((section, idx) => (
// //             <React.Fragment key={`${section.gradebarId}-${refreshKey}`}>
// //               {/* Section header */}
// //               <div className="my-3 flex items-center justify-between bg-gradient-to-r from-[#0f3a4a] to-[#1e60aa] px-4 py-3 rounded-xl shadow-xl border border-[#4eb0a2]">
// //                 <div className="text-white text-lg sm:text-xl font-bold tracking-wide flex items-center gap-2">
// //                   {/* <span className="bg-[#4eb0a2] text-black px-3 py-1 rounded-full text-xs font-extrabold shadow">{idx + 1}</span> */}
// //                   {editIndex === idx ? (
// //                     <input
// //                       value={newName}
// //                       onChange={(e) => setNewName(e.target.value)}
// //                       className="bg-gray-800 text-white px-2 py-1 rounded"
// //                       autoFocus
// //                       onKeyDown={(e) => {
// //                         if (e.key === "Enter") handleUpdateSection();
// //                         if (e.key === "Escape") setEditIndex(null);
// //                       }}
// //                     />
// //                   ) : (
// //                     <span>{section.label}</span>
// //                   )}
// //                 </div>
// //                 <button
// //                   onClick={() => {
// //                     if (editIndex === idx) handleUpdateSection();
// //                     else {
// //                       setEditIndex(idx);
// //                       setNewName(section.label);
// //                       setEditGradebarId(section.gradebarId);
// //                     }
// //                   }}
// //                   className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-all border border-white/30"
// //                 >
// //                   ✏️ {editIndex === idx ? "Save" : "Edit"}
// //                 </button>
// //               </div>

// //               {/* Player cards */}
// //               {section.players.map((player, pidx) => {
// //                 const canEdit =
// //                   user?.user_type?.toLowerCase() === "admin" ||
// //                   user?.id === player.user_id;
// //                 const globalIndex = idx * groupSize + pidx;
// //                 const isAllowed = globalIndex < allowedUsers;
// //                 return (
// //                   <PlayerCard
// //                     key={`${player.id}-${player.total_point}-${player.rank}-${refreshKey}`}
// //                     player={player}
// //                     rank={player.rank || globalIndex + 1}
// //                     canEdit={canEdit}
// //                     isAllowed={isAllowed}
// //                     ladderType={ladderType}
// //                     refreshKey={refreshKey}
// //                     onSelect={(action, playerData) => {
// //                       if (action === "proDialog") setIsProDialogOpen(true);
// //                       else if (action === "toastWarning")
// //                         toast.warning("You may only tap on your name");
// //                       else if (action === "select") {
// //                         dispatch(
// //                           setSelectedPlayer({
// //                             ...playerData,
// //                             ladder_id: ladderId,
// //                           })
// //                         );
// //                         setIsOpen(true);
// //                       }
// //                     }}
// //                   />
// //                 );
// //               })}
// //             </React.Fragment>
// //           ))}
// //         </div>
// //       )}

// //       {/* EditPlayer modal */}
// //       {selectedPlayer && (
// //         <EditPlayer
// //           open={isOpen}
// //           onClose={() => setIsOpen(false)}
// //           currentId={selectedPlayer?.id}
// //         />
// //       )}

// //       {/* Pro Dialog */}
// //       {isProDialogOpen && (
// //         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
// //           <div className="bg-white rounded-lg p-6 text-center space-y-4">
// //             <p className="text-lg font-bold">Premium Feature</p>
// //             <p className="text-gray-600">
// //               Please purchase first to unlock the ladder
// //             </p>
// //             <button
// //               onClick={handlePurchase}
// //               className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
// //             >
// //               Purchase Ladder
// //             </button>
// //             <button
// //               onClick={() => setIsProDialogOpen(false)}
// //               className="ml-2 bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
// //             >
// //               Cancel
// //             </button>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default Best5Players;




















// // ================================== 

// "use client";
// import Image from "next/image";
// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchLeaderboard,
//   setSelectedPlayer,
// } from "@/redux/slices/leaderboardSlice";
// import { EditPlayer } from "./EditPlayer";
// import { Skeleton } from "@/components/ui/skeleton";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { fetchUserProfile } from "@/redux/slices/profileSlice";
// import PlayerSearchInput from "./PlayerSearchInput";
// import LadderLinkPanel from "./LadderLinkPanel";
// import { useRouter, useSearchParams } from "next/navigation";
// import {
//   fetchGradebars,
//   resetGradebar,
// } from "@/redux/slices/gradebarSlice";
// import { paymentPage } from "@/helper/RouteName";
// import Logo from "@/public/logo.jpg";

// /* ================= PLAYER CARD (BEST5) ================= */
// const PlayerCard = ({
//   player,
//   rank,
//   canEdit,
//   isAllowed,
//   onSelect,
//   ladderType,
//   refreshKey,
//   groupSize,
// }) => {
//   const playerImageUrl = player.image
//     ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}?t=${Date.now()}`
//     : Logo;

//   // ✅ GLOBAL rank based section
//   const sectionStartRank =
//     Math.floor((rank - 1) / groupSize) * groupSize + 1;

//   const currentSectionRanks = Array.from(
//     { length: groupSize },
//     (_, i) => sectionStartRank + i
//   );

//   return (
//     <div
//       onClick={() => {
//         if (!isAllowed) return onSelect("proDialog");
//         if (!canEdit) return onSelect("toastWarning");
//         onSelect("select", player);
//       }}
//       className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all ${
//         isAllowed && canEdit
//           ? "cursor-pointer hover:bg-[#143238]"
//           : "opacity-70 cursor-not-allowed"
//       }`}
//       style={{ background: "#223848", border: "2px solid #4eb0a2" }}
//     >
//       {/* LEFT */}
//       <div className="flex-1">
//         <div className="flex items-center mb-2">
//           <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#48aaa8] text-white font-bold mr-2">
//             {rank}
//           </div>

//           <div className="flex-1 min-w-0">
//             <div className="text-white text-sm font-semibold truncate">
//               {player?.name}
//             </div>
//             <div className="text-xs text-[#d4e5e8] truncate">
//               {player?.phone}
//             </div>
//           </div>

//           <div className="ml-2">
//             <span className="bg-[#1b4542] text-[#fdf7c3] px-3 py-1 rounded-full font-bold border border-white">
//               {player.total_point || 0}
//             </span>
//           </div>
//         </div>

//         {/* ✅ ONLY BEST5 SCORE UI */}
//         {ladderType === "best5" && (
//           <>
//             {/* Headers */}
//             <div className="flex gap-1 mb-1 overflow-x-auto">
//               {currentSectionRanks.map((headerRank) => (
//                 <div
//                   key={`h-${headerRank}-${refreshKey}`}
//                   className="w-7 h-6 flex items-center justify-center text-xs text-white rounded bg-[#28495e] border border-[#4eb0a2]"
//                 >
//                   {headerRank}
//                 </div>
//               ))}
//             </div>

//             {/* Scores */}
//             <div className="flex gap-1 overflow-x-auto">
//               {currentSectionRanks.map((sectionRank) => {
//                 const found = player.result_details?.find(
//                   (item) => Number(item.rank) === Number(sectionRank)
//                 );

//                 return (
//                   <div
//                     key={`s-${player.id}-${sectionRank}-${refreshKey}`}
//                     className={`w-7 h-7 flex items-center justify-center rounded font-bold border ${
//                       found
//                         ? "bg-white text-black border-[#7ea1af]"
//                         : "bg-[#7ea1af]/40 border-[#528189]"
//                     }`}
//                   >
//                     {found ? found.point : ""}
//                   </div>
//                 );
//               })}
//             </div>
//           </>
//         )}
//       </div>

//       {/* RIGHT IMAGE */}
//       <div className="w-20 h-20 ml-3 flex items-center justify-center">
//         <Image
//           src={playerImageUrl}
//           alt={player.name}
//           width={80}
//           height={80}
//           className="object-cover rounded"
//           unoptimized
//         />
//       </div>
//     </div>
//   );
// };

// /* ================= MAIN BEST5 COMPONENT ================= */
// const Best5Players = () => {
//   const router = useRouter();
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladderId = searchParams.get("ladder_id");

//   const user = useSelector((state) => state.user?.user);
//   const subscription = useSelector((state) => state.user?.subscription);
//   const { players, selectedPlayer, loading } = useSelector(
//     (state) => state.player
//   );
//   const { gradebarDetails, gradebar } = useSelector(
//     (state) => state.gradebar
//   );

//   const ladderDetails =
//     useSelector(
//       (state) => state.player?.players?.[ladderId]?.ladderDetails
//     ) || {};
//   const ladderType = ladderDetails?.type;

//   const [allowedUsers, setAllowedUsers] = useState(10);
//   const [isOpen, setIsOpen] = useState(false);
//   const [loadingPlayers, setLoadingPlayers] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isProDialogOpen, setIsProDialogOpen] = useState(false);
//   const [localGradebars, setLocalGradebars] = useState([]);
//   const [groupSize, setGroupSize] = useState(7);
//   const [refreshKey, setRefreshKey] = useState(0);

//   const isRefreshingRef = useRef(false);

//   const playerList = players?.[ladderId]?.data || [];

//   /* ================= REFRESH FUNCTION ================= */
//   const refreshLeaderboard = useCallback(async () => {
//     if (!ladderId || isRefreshingRef.current) return;

//     isRefreshingRef.current = true;
//     setLoadingPlayers(true);
//     setRefreshKey((p) => p + 1);

//     try {
//       const ladderTypeForApi =
//         groupSize === 7 ? "bestof5" : "";

//       await Promise.all([
//         dispatch(fetchGradebars(ladderId)),
//         dispatch(
//           fetchLeaderboard(
//             ladderTypeForApi
//               ? { ladder_id: ladderId, type: ladderTypeForApi }
//               : { ladder_id: ladderId }
//           )
//         ),
//       ]);
//     } catch (err) {
//       console.error("Refresh failed", err);
//     } finally {
//       setLoadingPlayers(false);
//       setTimeout(() => {
//         isRefreshingRef.current = false;
//       }, 1500);
//     }
//   }, [ladderId, dispatch, groupSize]);

//   /* ================= EFFECTS ================= */
//   useEffect(() => {
//     if (ladderId) refreshLeaderboard();
//   }, [ladderId, refreshLeaderboard]);

//   useEffect(() => {
//     if (!isOpen && ladderId) {
//       const t = setTimeout(refreshLeaderboard, 500);
//       return () => clearTimeout(t);
//     }
//   }, [isOpen, ladderId, refreshLeaderboard]);

//   useEffect(() => {
//     const baseUsers = 10;
//     if (subscription) {
//       const expiry = new Date(subscription.subscription_expired_date);
//       setAllowedUsers(
//         expiry > new Date()
//           ? baseUsers + Number(subscription.no_of_users || 0)
//           : baseUsers
//       );
//     }
//   }, [subscription]);

//   useEffect(() => {
//     if (user?.id) dispatch(fetchUserProfile(user.id));
//   }, [user?.id, dispatch]);

//   useEffect(() => {
//     if (Array.isArray(gradebarDetails))
//       setLocalGradebars(gradebarDetails);
//     if (gradebar?.preset)
//       setGroupSize(Number(gradebar.preset));
//   }, [gradebarDetails, gradebar]);

//   useEffect(() => {
//     dispatch(setSelectedPlayer(null));
//   }, [ladderId, dispatch]);

//   /* ================= FILTER + GROUP ================= */
//   const filteredPlayers = searchQuery
//     ? playerList.filter((p) =>
//         p.name?.toLowerCase().includes(searchQuery.toLowerCase())
//       )
//     : playerList;

//   const uniquePlayers = Array.from(
//     new Map(filteredPlayers.map((p) => [p.id, p])).values()
//   );

//   const generateGrades = (playersArr, gradebars = []) => {
//     const size = Number(groupSize) || 7;
//     const out = [];
//     for (let i = 0; i < playersArr.length; i += size) {
//       const group = playersArr.slice(i, i + size);
//       const idx = Math.floor(i / size);
//       const gb = gradebars[idx];
//       out.push({
//         label: gb?.gradebar_name || `Minileague ${idx + 1}`,
//         players: group,
//         gradebarId: gb?.id ?? `fallback-${idx}`,
//       });
//     }
//     return out;
//   };

//   const grades = generateGrades(uniquePlayers, localGradebars);

//   const handlePurchase = () => router.push(paymentPage);

//   /* ================= UI ================= */
//   return (
//     <div className="space-y-6 relative" key={refreshKey}>
//       <ToastContainer position="top-right" autoClose={3000} />

//       {/* Ladder + Search */}
//       <div className="flex flex-col md:flex-row md:justify-between gap-2">
//         {user?.user_type?.toLowerCase() === "admin" && ladderId && (
//           <LadderLinkPanel ladderId={ladderId} />
//         )}
//         {playerList.length > 0 && (
//           <div className="md:w-[40%]">
//             <PlayerSearchInput
//               value={searchQuery}
//               onChange={setSearchQuery}
//             />
//           </div>
//         )}
//       </div>

//       {/* Loading */}
//       {loadingPlayers || loading ? (
//         Array.from({ length: 7 }).map((_, i) => (
//           <Skeleton key={i} className="h-16 w-full mb-1" />
//         ))
//       ) : (
//         grades.map((section, idx) => (
//           <React.Fragment key={`${section.gradebarId}-${refreshKey}`}>
//             {/* Section Header */}
//             <div className="bg-gradient-to-r from-[#114153] to-blue-800 px-4 py-2 rounded text-white font-bold">
//               {section.label}
//             </div>

//             {/* Players */}
//             {section.players.map((player, pidx) => {
//               const canEdit =
//                 user?.user_type?.toLowerCase() === "admin" ||
//                 user?.id === player.user_id;
//               const globalIndex = idx * groupSize + pidx;
//               const isAllowed = globalIndex < allowedUsers;

//               return (
//                 <PlayerCard
//                   key={`${player.id}-${player.rank}-${refreshKey}`}
//                   player={player}
//                   rank={player.rank || globalIndex + 1}
//                   canEdit={canEdit}
//                   isAllowed={isAllowed}
//                   ladderType={ladderType}
//                   refreshKey={refreshKey}
//                   groupSize={groupSize}
//                   onSelect={(action, playerData) => {
//                     if (action === "proDialog")
//                       setIsProDialogOpen(true);
//                     else if (action === "toastWarning")
//                       toast.warning(
//                         "You may only tap on your name"
//                       );
//                     else {
//                       dispatch(
//                         setSelectedPlayer({
//                           ...playerData,
//                           ladder_id: ladderId,
//                         })
//                       );
//                       setIsOpen(true);
//                     }
//                   }}
//                 />
//               );
//             })}
//           </React.Fragment>
//         ))
//       )}

//       {/* Edit Dialog */}
//       {selectedPlayer && (
//         <EditPlayer
//           open={isOpen}
//           onClose={() => {
//             setIsOpen(false);
//             dispatch(setSelectedPlayer(null));
//             if (user?.id)
//               dispatch(fetchUserProfile(user.id));
//           }}
//           currentId={selectedPlayer?.id}
//         />
//       )}

//       {/* Pro Dialog */}
//       {isProDialogOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded">
//             <p className="font-bold mb-2">Premium Feature</p>
//             <button
//               className="bg-red-500 text-white px-4 py-2 rounded"
//               onClick={handlePurchase}
//             >
//               Purchase
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Best5Players;


















// ===========================


"use client";
import Image from "next/image";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchLeaderboard,
  setSelectedPlayer,
} from "@/redux/slices/leaderboardSlice";
import { EditPlayer } from "./EditPlayer";
import { Skeleton } from "@/components/ui/skeleton";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { fetchUserProfile } from "@/redux/slices/profileSlice";
import PlayerSearchInput from "./PlayerSearchInput";
import LadderLinkPanel from "./LadderLinkPanel";
import { useRouter, useSearchParams } from "next/navigation";
import { fetchGradebars, resetGradebar } from "@/redux/slices/gradebarSlice";
import { paymentPage } from "@/helper/RouteName";
import { io } from "socket.io-client";
import Logo from "@/public/logo1.png";

//  PlayerCard Component
const PlayerCard = ({
  player,
  rank,
  canEdit,
  isAllowed,
  onSelect,
  ladderType,
  refreshKey,
}) => {
  const playerImageUrl = player.image
    ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${
        player.image
      }?t=${Date.now()}`
    : Logo;

  const groupSize = 6;
  const sectionStartRank = Math.floor((rank - 1) / groupSize) * groupSize + 1;
  const currentSectionRanks = Array.from(
    { length: groupSize },
    (_, i) => sectionStartRank + i
  );

  const preset = useSelector((state) => state.gradebar?.preset || 6);

  return (
    // new version
    <div
      onClick={() => {
        if (!isAllowed) return onSelect("proDialog");
        if (!canEdit) return onSelect("toastWarning");
        onSelect("select", player);
      }}
      className={`flex items-center justify-between px-2 py-2 mb-3 rounded-lg shadow transition-all font-sans ${
        isAllowed && canEdit
          ? "cursor-pointer hover:bg-[#143238]"
          : "opacity-70 cursor-not-allowed"
      } sm:px-4 sm:py-3`}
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

            {/* <div className="flex gap-1 overflow-x-auto">
              {Array.from({ length: preset || 6 }, (_, boxIdx) => {
                const boxNumber = boxIdx + 1;
                const found = player.result_details?.find(
                  (item) => item.rank === boxNumber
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
            </div> */}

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

// Main Players List Component
const Best5Players = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const ladderId = searchParams.get("ladder_id");

  const user = useSelector((state) => state.user?.user);
  const subscription = useSelector((state) => state.user?.subscription);
  const {
    players,
    selectedPlayer,
    loading: reduxLoading,
  } = useSelector((state) => state.player);
  const { gradebarDetails, gradebar } = useSelector((state) => state.gradebar);

  const ladderDetails =
    useSelector((state) => state.player?.players?.[ladderId]?.ladderDetails) ||
    {};
  const ladderType = ladderDetails?.type;

  const typeMinileague = useSelector((state) => state.ladder?.data?.type)
  console.log("minileague type : ", typeMinileague)

  const [allowedUsers, setAllowedUsers] = useState(10);
  const [isOpen, setIsOpen] = useState(false);
  const [loadingPlayers, setLoadingPlayers] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isProDialogOpen, setIsProDialogOpen] = useState(false);
  const [localGradebars, setLocalGradebars] = useState([]);
  const [groupSize, setGroupSize] = useState(6);
  const [refreshKey, setRefreshKey] = useState(0);
  const isRefreshingRef = useRef(false);
  

  // Edit section state
  const [editIndex, setEditIndex] = useState(null);
  const [newName, setNewName] = useState("");
  const [editGradebarId, setEditGradebarId] = useState(null);

  const playerList = players?.[ladderId]?.data || [];
  
  // check condition
  const [isSectionDialogOpen, setIsSectionDialogOpen] = useState(false);

  // Subscription logic
  useEffect(() => {
    const baseUsers = 10;
    if (subscription) {
      const expiry = new Date(subscription?.subscription_expired_date);
      setAllowedUsers(
        expiry > new Date()
          ? baseUsers + Number(subscription?.no_of_users || 0)
          : baseUsers
      );
    } else setAllowedUsers(baseUsers);
  }, [subscription]);

  // User profile
  useEffect(() => {
    if (user?.id) dispatch(fetchUserProfile(user.id));
  }, [user?.id, dispatch]);

  // Local gradebars
  useEffect(() => {
    if (Array.isArray(gradebarDetails)) setLocalGradebars(gradebarDetails);
    if (gradebar?.preset) setGroupSize(Number(gradebar.preset));
  }, [gradebarDetails, gradebar]);

  useEffect(() => {
    dispatch(setSelectedPlayer(null));
  }, [ladderId, dispatch]);

  const filteredPlayers = searchQuery
    ? playerList.filter((p) =>
        p.name?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : playerList;

  const uniquePlayers = Array.from(
    new Map(filteredPlayers.map((p) => [p.id, p])).values()
  );

  const generateGrades = (playersArr, gradebars = []) => {
    const size = Number(groupSize) || 6;
    const out = [];
    for (let i = 0; i < playersArr.length; i += size) {
      const group = playersArr.slice(i, i + size);
      const idx = Math.floor(i / size);
      const gb = gradebars[idx];
      out.push({
        label: gb?.gradebar_name || `Minileague ${idx + 1}`,
        players: group,
        gradebarId: gb?.id ?? `temp-${idx}`,
        isFallback: !gb?.id,
      });
    }
    return out;
  };

  const grades = generateGrades(uniquePlayers, localGradebars);

  const refreshLeaderboard = useCallback(async () => {
    if (!ladderId || isRefreshingRef.current) return;
    isRefreshingRef.current = true;
    setLoadingPlayers(true);
    setRefreshKey((prev) => prev + 1);

    try {
      await Promise.all([
        dispatch(fetchGradebars(ladderId)),
        dispatch(fetchLeaderboard({ ladder_id: ladderId })),
      ]);
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setLoadingPlayers(false);
      setTimeout(() => (isRefreshingRef.current = false), 1500);
    }
  }, [ladderId, dispatch]);

  useEffect(() => {
    if (ladderId) refreshLeaderboard();
  }, [ladderId, refreshLeaderboard]);

  const handlePurchase = () => router.push(paymentPage);

  const handleUpdateSection = async () => {
    if (!newName.trim()) return toast.error("Name required");
    if (!editGradebarId) return toast.error("Invalid Gradebar ID");

    try {
      if (String(editGradebarId).startsWith("temp-")) {
        const res = await fetch(
          "https://ne-games.com/leaderBoard/api/user/creategradeBar",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              appkey:
                "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy",
            },
            body: JSON.stringify({
              user_id: user?.id,
              ladder_id: ladderId,
              preset: groupSize,
              gradebar_name: newName.trim(),
            }),
          }
        );
        const data = await res.json();
        if (data?.status === 200)
          toast.success("Gradebar created successfully!");
        else toast.error(data?.message || "Failed to create gradebar");
      } else {
        const res = await fetch(
          "https://ne-games.com/leaderBoard/api/user/updateGradebarName",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              APPKEY:
                "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy",
            },
            body: JSON.stringify({
              gradebar_details_id: editGradebarId,
              name: newName.trim(),
            }),
          }
        );
        const data = await res.json();
        if (data?.success) toast.success("Updated Successfully");
        else toast.error(data?.message || "Update failed");
      }
    } catch (err) {
      toast.error("Server error");
    } finally {
      setEditIndex(null);
      setEditGradebarId(null);
      refreshLeaderboard();
    }
  };

  const handlePresetChange = async (value) => {
    setGroupSize(value);
    if (!ladderId || !user?.id) return;
    try {
      await dispatch(
        resetGradebar({
          user_id: user.id,
          ladder_id: ladderId,
          gradebar_id: gradebar?.id,
          preset: value,
          gradebar_name: "Minileague",
        })
      ).unwrap();
    } catch (err) {
      console.error(err);
      toast.error("Failed to reset gradebar!");
    }
  };

  return (
    <div id="print-section" className="space-y-6 relative" key={refreshKey}>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />

      {/* Edit Sections UI */}
      <div className="mb-6 flex justify-between items-center sm:flex-row sm:items-center gap-3 bg-gradient-to-r from-gray-900 to-cyan-900 p-4 rounded-xl shadow-lg border border-teal-600">
        <label
          htmlFor="groupSize"
          className="text-white font-bold text-lg sm:text-xl"
        >
          Edit Sections:
        </label>
        <select
          id="groupSize"
          value={groupSize}
          onChange={(e) => handlePresetChange(Number(e.target.value))}
          className="px-8 py-2 rounded-lg border border-white/40 bg-white/10 text-white font-semibold backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all"
        >
          {[1, 2, 3, 4, 5, 6, 7].map((size) => (
            <option key={size} value={size} className="text-black">
              {size}
            </option>
          ))}
        </select>
      </div>

      {/* Ladder link + search */}
      <div className="flex flex-col mb-10 gap-3 sm:flex-col md:flex-row md:items-center md:gap-2 md:justify-between">
        {user?.user_type?.toLowerCase() === "admin" && ladderId && (
          <LadderLinkPanel ladderId={ladderId} />
        )}
        <div className="w-full text-white md:w-[40%]">
          {playerList.length > 0 && (
            <PlayerSearchInput value={searchQuery} onChange={setSearchQuery} />
          )}
        </div>
      </div>

      {/* Loading */}
      {loadingPlayers || reduxLoading ? (
        <div>
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-md mb-1" />
          ))}
        </div>
      ) : (
        <div>
          {grades.map((section, idx) => (
            <React.Fragment key={`${section.gradebarId}-${refreshKey}`}>
              {/* Section header */}
              <div className="my-3 flex items-center justify-between bg-gradient-to-r from-[#0f3a4a] to-[#1e60aa] px-4 py-3 rounded-xl shadow-xl border border-[#4eb0a2]">
                <div className="text-white text-lg sm:text-xl font-bold tracking-wide flex items-center gap-2">
                  {/* <span className="bg-[#4eb0a2] text-black px-3 py-1 rounded-full text-xs font-extrabold shadow">{idx + 1}</span> */}
                  {editIndex === idx ? (
                    <input
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="bg-gray-800 text-white px-2 py-1 rounded"
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleUpdateSection();
                        if (e.key === "Escape") setEditIndex(null);
                      }}
                    />
                  ) : (
                    <span>{section.label}</span>
                  )}
                </div>
                <button
                  onClick={() => {
                    if (editIndex === idx) handleUpdateSection();
                    else {
                      setEditIndex(idx);
                      setNewName(section.label);
                      setEditGradebarId(section.gradebarId);
                    }
                  }}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-all border border-white/30"
                >
                  ✏️ {editIndex === idx ? "Save" : "Edit"}
                </button>
              </div>

              {/* Player cards */}
              {section.players.map((player, pidx) => {
                const canEdit =
                  user?.user_type?.toLowerCase() === "admin" ||
                  user?.id === player.user_id;
                const globalIndex = idx * groupSize + pidx;
                const isAllowed = globalIndex < allowedUsers;
                return (
                  <PlayerCard
                    key={`${player.id}-${player.total_point}-${player.rank}-${refreshKey}`}
                    player={player}
                    rank={player.rank || globalIndex + 1}
                    canEdit={canEdit}
                    isAllowed={isAllowed}
                    ladderType={ladderType}
                    refreshKey={refreshKey}
                    onSelect={(action, playerData) => {
                      if (action === "proDialog") setIsProDialogOpen(true);
                      else if (action === "toastWarning")
                        toast.warning("You may only tap on your name");
                      else if (action === "select") {
                        dispatch(
                          setSelectedPlayer({
                            ...playerData,
                            ladder_id: ladderId,
                          })
                        );
                        setIsOpen(true);
                      }
                    }}
                  />
                );
              })}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* EditPlayer modal */}
      {selectedPlayer && (
        <EditPlayer
          open={isOpen}
          onClose={() => setIsOpen(false)}
          currentId={selectedPlayer?.id}
        />
      )}

      {/* Pro Dialog */}
      {isProDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 text-center space-y-4">
            <p className="text-lg font-bold">Premium Feature</p>
            <p className="text-gray-600">
              Please purchase first to unlock the ladder
            </p>
            <button
              onClick={handlePurchase}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Purchase Ladder
            </button>
            <button
              onClick={() => setIsProDialogOpen(false)}
              className="ml-2 bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Best5Players;

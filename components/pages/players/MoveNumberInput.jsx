
// "use client";

// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { useDispatch, useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import { ArrowLeft, X, CheckCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox";
// import { movePlayer, movePlayerBestOf5 } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { useSearchParams } from "next/navigation";
// import { fetchUserActivity } from "@/redux/slices/activitySlice";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";
// import PlayerBet from "./PlayerBet";

// const MoveNumberInput = ({
//    onClose,
//   currentId,
//   currentRank,
//   setLoading,
//   selectedPlayer,
//   userId,
//   ladderId
// }) => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");

//   console.log("currentId =>", currentId)
//   console.log("currentRank =>", currentRank)
//   console.log("selectedId=>",selectedPlayer)
//   console.log("userId =>", userId)
//   console.log("ladderId =>",ladder_id)

//   // States
//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState("");
//   const [score, setScore] = useState("");
//   const [betDescription, setBetDescription] = useState("");
//   const [showSectionAlert, setShowSectionAlert] = useState(false);

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   // Selectors
//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;


//   // Ladder players: try both places (player store and minileague store) for robustness
//   const rawPlayersFromPlayerStore =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];

//   const rawMiniLeague = useSelector((state) => state.minileague?.data || []);

//   // Ladder details for getting ladderType when available
//   const ladderDetails =
//     useSelector(
//       (state) => state.player?.players?.[ladder_id]?.ladderDetails
//     ) || {};

//   // Prefer ladderDetails.type if present, else fallback to global ladder type in redux (if any)
//   let ladderType = ladderDetails?.type || useSelector((s) => s.ladder?.data?.type);

//   // Normalize ladderType string (defensive)
//   if (typeof ladderType === "string") ladderType = ladderType.trim().toLowerCase();

//   // Build players array and section map for minileague
//   let players = [];
//   let sectionMap = {}; // id -> sectionIndex (only used for minileague)

//   if (ladderType === "minileague") {
//     // Prefer rawMiniLeague (API shaped) if present, otherwise try rawPlayersFromPlayerStore
//     const source = Array.isArray(rawMiniLeague) && rawMiniLeague.length ? rawMiniLeague : rawPlayersFromPlayerStore;

//     // flatten users_record from each section
//     source.forEach((sectionObj, sectionIndex) => {
//       const users = sectionObj?.users_record || sectionObj?.users || [];
//       if (Array.isArray(users) && users.length) {
//         users.forEach((p) => {
//           // push normalized player
//           players.push({
//             ...p,
//             id: Number(p.id),
//             rank: p.rank != null ? Number(p.rank) : p.rank,
//           });
//           // map id to section index for section checks
//           if (p?.id != null) sectionMap[Number(p.id)] = sectionIndex;
//         });
//       }
//     });
//   } else {
//     // For best3 / best5 / normal ladder players are usually flat
//     const source = Array.isArray(rawPlayersFromPlayerStore) ? rawPlayersFromPlayerStore : rawMiniLeague;
//     players = (source || []).map((p) => ({
//       ...p,
//       id: Number(p.id),
//       rank: p.rank != null ? Number(p.rank) : p.rank,
//     }));
//   }

//   // For fallback, if selectedPlayer prop is present and currentId is missing, ensure currentId uses it
//   const effectiveCurrentId = currentId || selectedPlayer?.id || null;

//   // Challenged player by rank (entered by user)
//   const challengedPlayer = players.find((p) => Number(p.rank) === Number(selectedNumber)) || null;

//   const preset = useSelector((state) => state.gradebar?.preset) || 6;

//   // Loading skeleton
//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 600);
//     return () => clearTimeout(timer);
//   }, []);

//   // Event Handlers
//   const handleNumberClick = (num) => {
//     if (String(selectedNumber).length < 3) {
//       setSelectedNumber((prev) => String(prev) + String(num));
//     }
//   };

//   const handleBackspace = () => setSelectedNumber((prev) => String(prev).slice(0, -1));
//   const handleCancel = () => onClose();

//   const resetForm = () => {
//     setSelectedNumber("");
//     setResultType("");
//     setScore("");
//     setBetDescription("");
//   };

//   // Find current player from flattened players (robust)
//   const currentPlayer = players.find((p) => String(p.id) === String(effectiveCurrentId)) || null;

//   // ============================================
//   // confirmMove -> send correct payloads to backend
//   // ============================================
//   // const confirmMove = async () => {
//   //   if (!user_id || !ladder_id || !effectiveCurrentId) {
//   //     toast.error("Missing required information.");
//   //     setShowConfirm(false);
//   //     return;
//   //   }

//   //   try {
//   //     setLoading(true);

//   //     // Build payloads according to ladder type
//   //     let payload;
//   //     if (ladderType === "minileague") {
//   //       // For minileague we treat as bestOf5 endpoint (movePlayerBestOf5)
//   //       payload = {
//   //         user_id: Number(user_id),
//   //         ladder_id: Number(ladder_id),
//   //         match_status: resultType, // expected values from backend ("beat"/"lost" or "win"/"loss"? keep as before)
//   //         move_to_rank: Number(selectedNumber),
//   //         move_from_rank: currentRank != null ? Number(currentRank) : undefined,
//   //         score: score || "",
//   //         bet: betDescription || "",
//   //       };

//   //       console.log("MINILEAGUE PAYLOAD:", payload);
//   //       await dispatch(movePlayerBestOf5(payload)).unwrap();
//   //     } else {
//   //       // Normal ladder / best5 (non-minileague) - use movePlayer
//   //       payload = {
//   //         user_id: Number(user_id),
//   //         ladder_id: Number(ladder_id),
//   //         match_status: resultType,
//   //         move_from_user_id: effectiveCurrentId,
//   //         move_to_rank: Number(selectedNumber),
//   //         move_from_rank: currentRank != null ? Number(currentRank) : undefined,
//   //         score: score || "",
//   //       };

//   //       console.log("NORMAL LADDER PAYLOAD:", payload);
//   //       await dispatch(movePlayer(payload)).unwrap();
//   //     }

//   //     // Refresh leaderboard & activity
//   //     await Promise.all([dispatch(fetchLeaderboard({ ladder_id })), dispatch(fetchUserActivity({ ladder_id }))]);

//   //     toast.success("Result posted successfully!");
//   //     setShowConfirm(false);
//   //     resetForm();
//   //     onClose();
//   //   } catch (err) {
//   //     console.error("Error Details:", err);
//   //     // Try to show readable error
//   //     const msg = err?.message || err?.error || "Result Already Posted";
//   //     toast.error(msg);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };


//   // ==================== 123
//   const confirmMove = async () => {
//   if (!userId || !ladderId || !effectiveCurrentId) {
//     toast.error("Missing required information.");
//     setShowConfirm(false);
//     return;
//   }

//   try {
//     setLoading(true);

//     let payload;
//     if (ladderType === "minileague") {
//       payload = {
//         user_id: Number(userId),
//         ladder_id: Number(ladderId),
//         match_status: resultType,
//         move_to_rank: Number(selectedNumber),
//         move_from_rank: currentRank != null ? Number(currentRank) : undefined,
//         score: score || "",
//         bet: betDescription || "",
//       };

//       await dispatch(movePlayerBestOf5(payload)).unwrap();
//     } else {
//       payload = {
//         user_id: Number(userId),
//         ladder_id: Number(ladderId),
//         match_status: resultType,
//         move_from_user_id: effectiveCurrentId,
//         move_to_rank: Number(selectedNumber),
//         move_from_rank: currentRank != null ? Number(currentRank) : undefined,
//         score: score || "",
//       };

//       await dispatch(movePlayer(payload)).unwrap();
//     }

//     await Promise.all([
//       dispatch(fetchLeaderboard({ ladder_id: ladderId })),
//       dispatch(fetchUserActivity({ ladder_id: ladderId })),
//     ]);

//     toast.success("Result posted successfully!");
//     setShowConfirm(false);
//     resetForm();
//     onClose();
//   } catch (err) {
//     const msg = err?.message || err?.error || "Result Already Posted";
//     toast.error(msg);
//   } finally {
//     setLoading(false);
//   }
// };



//   // ================================
//   // handleEnter validation and section check
//   // ================================
//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !effectiveCurrentId) {
//       toast.error("Missing required information.");
//       return;
//     }

//     if (!selectedNumber || isNaN(selectedNumber) || Number(selectedNumber) <= 0) {
//       toast.error("Please enter a valid rank number.");
//       return;
//     }

//     if (!resultType) {
//       toast.error("Please select 'Beat' or 'Lost'.");
//       return;
//     }

//     // Ensure score required for best3/best5/minileague best-of-5 semantics
//     if ((ladderType === "best3" || ladderType === "best5" || ladderType === "minileague") && !score) {
//       toast.error("Please select the match score.");
//       return;
//     }

//     if (!challengedPlayer) {
//       toast.error(`Player with rank ${selectedNumber} not found.`);
//       return;
//     }

//     if (!currentPlayer) {
//       toast.error("Current player not found.");
//       return;
//     }

//     // Section check:
//     // For minileague we use sectionMap (API-provided sections)
//     if (ladderType === "minileague") {
//       const currentSection = sectionMap[Number(currentPlayer.id)];
//       const targetSection = sectionMap[Number(challengedPlayer.id)];
//       if (currentSection == null || targetSection == null) {
//         // fallback to rank-based check if mapping missing
//         const currentSectionIndex = Math.floor((Number(currentPlayer.rank) - 1) / Number(preset));
//         const targetSectionIndex = Math.floor((Number(challengedPlayer.rank) - 1) / Number(preset));
//         if (currentSectionIndex !== targetSectionIndex) {
//           setShowSectionAlert(true);
//           return;
//         }
//       } else {
//         if (currentSection !== targetSection) {
//           setShowSectionAlert(true);
//           return;
//         }
//       }
//     } else {
//       // For normal ladders use preset-based sectioning
//       const currentSectionIndex = Math.floor((Number(currentPlayer.rank) - 1) / Number(preset));
//       const targetSectionIndex = Math.floor((Number(challengedPlayer.rank) - 1) / Number(preset));
//       if (currentSectionIndex !== targetSectionIndex) {
//         setShowSectionAlert(true);
//         return;
//       }
//     }

//     setShowConfirm(true);
//   };

//   // Score options (keep minileague treated same as best5)
//   const scoreOptions =
//     ladderType === "best3" ? ["2-0", "2-1"] : ladderType === "best5" || ladderType === "minileague" ? ["3-0", "3-1", "3-2"] : [];

//   if (localLoading) {
//     return (
//       <div className="w-full max-w-lg mx-auto p-4 space-y-6">
//         <Skeleton className="h-6 w-3/4 bg-gray-700 rounded-lg" />
//         <Skeleton className="h-10 w-full bg-gray-700 rounded-lg" />
//         <div className="flex gap-4">
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//         </div>
//         {(ladderType === "best3" || ladderType === "best5" || ladderType === "minileague") && (
//           <Skeleton className="h-8 w-full bg-gray-700 rounded-lg" />
//         )}
//         <div className="grid grid-cols-3 gap-3">
//           {Array.from({ length: 12 }).map((_, i) => (
//             <Skeleton key={i} className="h-14 w-full bg-gray-700 rounded-lg" />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <motion.div
//       layout
//       className="
//       w-full
//       max-w-[95vw] sm:max-w-xl md:max-w-2xl lg:max-w-3xl
//       mx-auto
//       p-3 sm:p-5 md:p-6
//       text-gray-100
//       rounded-xl
//       max-h-[60vh]
//       overflow-y-auto
//       scrollbar-thin
//       scrollbar-thumb-gray-600
//       scrollbar-track-transparent
//       h-[30vh]
//     "
//     >
//       <h3 className="mb-4 text-xl sm:text-2xl font-bold text-violet-200 text-center">Record Match Result</h3>

//       {/* Result Selection */}
//       <div className="mb-4 p-4 bg-gray-900/70 rounded-xl border border-gray-700 shadow-md">
//         <p className="text-sm font-medium mb-4 text-gray-300 text-center">Select the Match Outcome</p>

//         <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-center gap-4">
//           <div className="flex items-center justify-between mx-auto gap-8">
//             <div className="flex items-center gap-2">
//               <Checkbox
//                 id="beat"
//                 checked={resultType === "beat"}
//                 onCheckedChange={(val) => setResultType(val ? "beat" : "")}
//                 className="border-green-300 data-[state=checked]:bg-green-500"
//               />
//               <label htmlFor="beat" className="text-base font-medium cursor-pointer">
//                 Beat
//               </label>
//             </div>

//             <div className="flex items-center gap-2">
//               <Checkbox
//                 id="lost"
//                 checked={resultType === "lost"}
//                 onCheckedChange={(val) => setResultType(val ? "lost" : "")}
//                 className="border-red-300 data-[state=checked]:bg-red-500"
//               />
//               <label htmlFor="lost" className="text-base font-medium cursor-pointer">
//                 Lost
//               </label>
//             </div>
//           </div>

//           <PlayerBet betDescription={betDescription} setBetDescription={setBetDescription} />
//         </div>
//       </div>

//       {/* Score Selection */}
//       {(ladderType === "best3" || ladderType === "best5" || ladderType === "minileague") && (
//         <div className="mb-4 p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-md">
//           <p className="text-sm font-medium mb-3 text-gray-300 text-center">Select Final Score ({ladderType === "best3" ? "Best of 3" : "Best of 5 / Minileague"})</p>

//           <div className="flex sm:flex justify-center gap-2">
//             {scoreOptions.map((s) => (
//               <div key={s} className="flex items-center gap-2">
//                 <Checkbox
//                   id={s}
//                   checked={score === s}
//                   onCheckedChange={(val) => setScore(val ? s : "")}
//                   className="border-violet-500 data-[state=checked]:bg-violet-600"
//                 />
//                 <label htmlFor={s} className="text-base font-medium cursor-pointer">{s}</label>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Rank Input + Numpad */}
//       <div className="flex flex-col md:flex-row gap-5 md:gap-8 items-center p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-xl">
//         {/* Input */}
//         <div className="w-full md:w-1/2 flex flex-col items-center md:items-start">
//           <p className="text-base font-medium mb-2 text-gray-300">Enter Challenged Rank</p>

//           <Input
//             value={selectedNumber}
//             readOnly
//             placeholder="---"
//             className="
//             mb-3
//             text-3xl sm:text-4xl
//             text-center
//             font-mono
//             w-full
//             max-w-[180px]
//             bg-gray-900
//             border-violet-500
//             text-violet-400
//             tracking-widest
//             rounded-xl
//           "
//           />

//           {challengedPlayer && (
//             <p className="text-base text-gray-100 mt-1">
//               Player: <span className="font-semibold">{challengedPlayer.name}</span>
//             </p>
//           )}
//         </div>

//         {/* Numpad */}
//         <div className="w-full md:w-1/2 max-w-xs grid grid-cols-3 gap-3">
//           {numberButtons.map((num) => (
//             <motion.button
//               key={num}
//               onClick={() => handleNumberClick(num)}
//               style={{ touchAction: "manipulation" }}
//               whileTap={{ scale: 0.95 }}
//               className="
//               h-12
//               w-full
//               bg-gray-700
//               text-gray-100
//               hover:bg-violet-600
//               transition-all
//               text-xl
//               font-bold
//               rounded-xl
//               shadow-lg
//               border
//               border-gray-600
//             "
//             >
//               {num}
//             </motion.button>
//           ))}
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex flex-col sm:flex-row gap-3 mt-6">
//         <Button variant="outline" onClick={handleBackspace} className="w-full sm:w-auto bg-gray-700 text-gray-300">
//           <ArrowLeft className="w-4 h-4 mr-1" /> Backspace
//         </Button>

//         <Button variant="destructive" onClick={handleCancel} className="w-full sm:w-auto">
//           <X className="w-4 h-4 mr-1" /> Cancel
//         </Button>

//         <Button
//           onClick={handleEnter}
//           disabled={!selectedNumber || !resultType || ((ladderType === "best3" || ladderType === "best5" || ladderType === "minileague") && !score)}
//           className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold"
//         >
//           <CheckCircle className="w-4 h-4 mr-1" /> Post Result
//         </Button>
//       </div>

//       {/* Confirm Dialog */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent className="bg-gray-900 border-violet-500 text-gray-100 w-[92vw] sm:max-w-md">
//           <AlertDialogHeader>
//             <AlertDialogTitle className="text-xl font-bold text-violet-400 flex items-center gap-2">
//               <CheckCircle className="text-green-500 h-5 w-5" /> Confirm Result
//             </AlertDialogTitle>

//             <AlertDialogDescription className="text-gray-300 mt-3 text-sm">
//               You are confirming the result for rank <b>#{selectedNumber}</b>.
//             </AlertDialogDescription>
//           </AlertDialogHeader>

//           <AlertDialogFooter className="mt-5 flex flex-col sm:flex-row gap-3">
//             <AlertDialogCancel className="w-full text-gray-800 sm:w-auto">Go Back</AlertDialogCancel>

//             <AlertDialogAction onClick={confirmMove} className="w-full sm:w-auto bg-green-600 hover:bg-green-700">
//               Confirm & Post
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {/* Section Alert */}
//       <AlertDialog open={showSectionAlert} onOpenChange={setShowSectionAlert}>
//         <AlertDialogContent className="bg-gray-900 border-red-500 text-gray-100 w-[92vw] sm:max-w-md">
//           <AlertDialogHeader>
//             <AlertDialogTitle className="text-xl font-bold text-red-400">Invalid Match!</AlertDialogTitle>

//             <AlertDialogDescription className="text-gray-300 mt-3 text-sm">
//               You can only play with players from the <b>same section</b>.
//               <br />
//               Cross-section matches are <b>not allowed</b>.
//             </AlertDialogDescription>
//           </AlertDialogHeader>

//           <AlertDialogFooter className="mt-5">
//             <AlertDialogAction onClick={() => setShowSectionAlert(false)} className="bg-red-600 hover:bg-red-700">
//               OK, Got It
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;



// =====================================================================




// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast } from "react-toastify";
// import { ArrowLeft, X } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox";
// import { movePlayer } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { useSearchParams } from "next/navigation";
// import { fetchUserActivity } from "@/redux/slices/activitySlice";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";

// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {}, // ✅ winner
// }) => {
//   const dispatch = useDispatch();

//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [isCancelled, setIsCancelled] = useState(false);
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState(""); // beat | lost
//   const [score, setScore] = useState(""); // ✅ New state

//   const scoreOptions = ["3-0", "3-1", "3-2"];
//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   // ✅ User info
//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;

//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");

//   const { loading } = useSelector((state) => state?.playerMoving || {});
//   const players =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];

//   // ✅ Find loser based on entered rank
//   const loserPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLocalLoading(false);
//     }, 1500);
//     return () => clearTimeout(timer);
//   }, []);

//   const handleNumberClick = (num) => {
//     setSelectedNumber((prev) => prev + num);
//     setIsCancelled(false);
//   };

//   const handleBackspace = () => {
//     setSelectedNumber((prev) => prev.slice(0, -1));
//   };

//   const handleCancel = () => {
//     onClose();
//   };

//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing user ID, ladder ID, or current player ID.");
//       return;
//     }

//     if (!selectedNumber || isNaN(selectedNumber)) {
//       toast.error("Please enter a valid numeric rank.");
//       return;
//     }

//     if (!resultType) {
//       toast.error("Please select whether you Beat or Lost to the player.");
//       return;
//     }

//     setShowConfirm(true);
//   };

//   const confirmMove = async () => {
//     try {
//       onClose();
//       setLoading(true);

//       if (resultType === "beat") {
//         // ✅ Beat case
//         await dispatch(
//           movePlayer({
//             user_id,
//             move_from_user_id: currentId,
//             move_to_rank: Number(selectedNumber),
//             ladder_id,
//             match_status: "beat",
//             score,
//           })
//         ).unwrap();

//         await dispatch(fetchLeaderboard({ ladder_id }));
//         await dispatch(fetchUserActivity({ ladder_id }));

//         toast.success("Beat success !", { autoClose: 1000 });
//       } else if (resultType === "lost") {
//         // ✅ Lost case
//         await dispatch(
//           movePlayer({
//             user_id,
//             move_from_user_id: currentId,
//             move_to_rank: Number(selectedNumber),
//             ladder_id,
//             match_status: "lost",
//             score,
//           })
//         ).unwrap();

//         await dispatch(fetchUserActivity({ ladder_id }));

//         toast.warn("Lost success !", { autoClose: 1000 });
//       }

//       // Reset states
//       setSelectedNumber("");
//       setResultType("");
//       setScore("");
//     } catch (err) {
//       toast.error(`${err?.message || "Failed to submit result."}`);
//     }
//   };

//   // ✅ Loader skeleton
//   if (localLoading) {
//     return (
//       <div className="w-full max-w-md p-6 border rounded-xl bg-white dark:bg-gray-900 shadow-lg space-y-6 animate-in fade-in-50">
//         <Skeleton className="h-6 w-2/3 mx-auto rounded-lg" />
//         <Skeleton className="h-12 w-full rounded-lg" />
//         <div className="grid grid-cols-3 gap-3">
//           {Array.from({ length: 9 }).map((_, i) => (
//             <Skeleton key={i} className="h-12 w-full rounded-lg" />
//           ))}
//         </div>
//         <div className="grid grid-cols-3 gap-3">
//           <div />
//           <Skeleton className="h-12 w-full rounded-lg" />
//           <div />
//         </div>
//         <div className="flex gap-3">
//           <Skeleton className="h-10 flex-1 rounded-lg" />
//           <Skeleton className="h-10 flex-1 rounded-lg" />
//           <Skeleton className="h-10 flex-1 rounded-lg" />
//         </div>
//       </div>
//     );
//   }

//   return (
//     <motion.div layout className="sm:px-8 sm:py-4 overflow-hidden">
//       <h3 className="mb-3">Enter the rank of the player you challenged</h3>

//       <div className="mb-2">
//         <p className="text-sm font-medium text-black">Please Select First :</p>
//       </div>

//       {/* ✅ Beat / Lost To selection */}
//       <div className="flex items-center gap-4 flex-wrap mb-3">
//         <div className="flex items-center gap-2">
//           <Checkbox
//             id="beat"
//             checked={resultType === "beat"}
//             onCheckedChange={(val) => setResultType(val ? "beat" : "")}
//           />
//           <label
//             htmlFor="beat"
//             className="text-sm font-medium leading-none cursor-pointer"
//           >
//             Beat
//           </label>
//         </div>

//         <div className="flex items-center gap-2">
//           <Checkbox
//             id="lost"
//             checked={resultType === "lost"}
//             onCheckedChange={(val) => setResultType(val ? "lost" : "")}
//           />
//           <label
//             htmlFor="lost"
//             className="text-sm font-medium leading-none cursor-pointer"
//           >
//             Lost to
//           </label>
//         </div>

//         {/* ✅ Score options */}
//         {scoreOptions.map((s) => (
//           <div key={s} className="flex items-center gap-2">
//             <Checkbox
//               id={s}
//               checked={score === s}
//               onCheckedChange={(val) => setScore(val ? s : "")}
//             />
//             <label
//               htmlFor={s}
//               className="text-sm font-medium leading-none cursor-pointer"
//             >
//               {s}
//             </label>
//           </div>
//         ))}
//       </div>

//       <Input
//         value={selectedNumber}
//         readOnly
//         placeholder="Enter Rank"
//         className={`mb-4 text-center font-mono w-80 ${
//           isCancelled && !selectedNumber ? "line-through text-gray-400" : ""
//         }`}
//       />

//       <div className="grid grid-cols-3 gap-1 mb-4 w-80">
//         {numberButtons.map((num) => (
//           <Button
//             key={num}
//             variant="outline"
//             onClick={() => handleNumberClick(num)}
//           >
//             {num}
//           </Button>
//         ))}
//       </div>

//       <div className="flex gap-1 w-80">
//         <Button variant="outline" onClick={handleBackspace}>
//           <ArrowLeft /> Backspace
//         </Button>
//         <Button
//           variant="destructive"
//           onClick={handleCancel}
//           className="cursor-pointer"
//         >
//           <X className="w-4 h-4" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           disabled={loading}
//           className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white"
//         >
//           {loading ? "Processing..." : "Post Result"}
//         </Button>
//       </div>

//       {/* ✅ Confirm Dialog */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Confirm Result 🎉</AlertDialogTitle>
//             <AlertDialogDescription>
//   {resultType === "beat" ? (
//     <>
//       Congratulations to{" "}
//       <span className="font-semibold text-green-700">
//         {selectedPlayer?.name || "You"}
//       </span>{" "}
//       who beat{" "}
//       <span className="font-semibold text-purple-600">
//         {loserPlayer?.name || "opponent"}
//       </span>{" "}
//       {score && (
//         <>
//           by <span className="font-semibold">{score}</span>{" "}
//         </>
//       )}
//       {/* to become club ranked number{" "}
//       <span className="font-semibold">{currentRank || "?"}</span>{" "} */}
//     </>
//   ) : (
//     <>
//       Congratulations to{" "}
//       <span className="font-semibold text-green-700">
//         {loserPlayer?.name || "opponent"}
//       </span>{" "}
//       who resisted the challenge of{" "}
//       <span className="font-semibold text-purple-600">
//         {selectedPlayer?.name || "You"}
//       </span>{" "}
//       {score && (
//         <>
//           by <span className="font-semibold">{score}</span>{" "}
//         </>
//       )}
//       {/* to remain club ranked number{" "}
//       <span className="font-semibold">{currentRank || "?"}</span>{" "} */}
//     </>
//   )}
// </AlertDialogDescription>

//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel className="bg-red-100 hover:bg-red-200">
//               Cancel
//             </AlertDialogCancel>
//             <AlertDialogAction
//               onClick={confirmMove}
//               className="bg-green-600 hover:bg-green-700"
//             >
//               Confirm
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;



















// "use client";

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast } from "react-toastify";
// import { ArrowLeft, X } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox";
// import { movePlayer } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { useSearchParams } from "next/navigation";
// import { fetchUserActivity } from "@/redux/slices/activitySlice";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";

// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
 
// }) => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");

//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState(""); // Beat / Lost
//   const [score, setScore] = useState(""); // Best 3 / 5 scores
 

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   // User info
//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;

//   const players =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];
//   const ladderDetails =
//     useSelector((state) => state.player?.players?.[ladder_id]?.ladderDetails) || {};
//   const ladderType = ladderDetails?.type || "winlose";

//   const loserPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;

//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1500);
//     return () => clearTimeout(timer);
//   }, []);

//   const handleNumberClick = (num) => setSelectedNumber((prev) => prev + num);
//   const handleBackspace = () => setSelectedNumber((prev) => prev.slice(0, -1));
//   const handleCancel = () => onClose();

//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing user ID, ladder ID, or current player ID.");
//       return;
//     }
//     if (!selectedNumber || isNaN(selectedNumber)) {
//       toast.error("Please enter a valid numeric rank.");
//       return;
//     }
//     if (!resultType) {
//       toast.error("Please select Beat or Lost to.");
//       return;
//     }
//     if ((ladderType === "best3" || ladderType === "best5") && !score) {
//       toast.error("Please select the match score.");
//       return;
//     }
//     setShowConfirm(true);
//   };

//   const confirmMove = async () => {
//     try {
//       onClose();
//       setLoading(true);

//       const payload = {
//         user_id,
//         move_from_user_id: currentId,
//         move_to_rank: Number(selectedNumber),
//         ladder_id,
//         match_status: resultType,
//       };

//       if (ladderType === "best3" || ladderType === "best5") payload.score = score;

//       await dispatch(movePlayer(payload)).unwrap();
//       await dispatch(fetchLeaderboard({ ladder_id }));
//       await dispatch(fetchUserActivity({ ladder_id }));

//       toast.success(
//         ladderType === "winlose"
//           ? resultType === "beat"
//             ? "Beat success!"
//             : "Lost success!"
//           : "Result submitted successfully!",
//         { autoClose: 1000 }
//       );

//       setSelectedNumber("");
//       setResultType("");
//       setScore("");
//     } catch (err) {
//       toast.error(err?.message || "Failed to submit result.");
//     }
//   };

//   if (localLoading) {
//     return (
//       <div className="w-full max-w-md p-6 border rounded-xl bg-white dark:bg-gray-900 shadow-lg space-y-6 animate-in fade-in-50">
//         <Skeleton className="h-6 w-2/3 mx-auto rounded-lg" />
//         <Skeleton className="h-12 w-full rounded-lg" />
//         <div className="grid grid-cols-3 gap-3">
//           {Array.from({ length: 9 }).map((_, i) => (
//             <Skeleton key={i} className="h-12 w-full rounded-lg" />
//           ))}
//         </div>
//         <div className="grid grid-cols-3 gap-3">
//           <div />
//           <Skeleton className="h-12 w-full rounded-lg" />
//           <div />
//         </div>
//         <div className="flex gap-3">
//           <Skeleton className="h-10 flex-1 rounded-lg" />
//           <Skeleton className="h-10 flex-1 rounded-lg" />
//           <Skeleton className="h-10 flex-1 rounded-lg" />
//         </div>
//       </div>
//     );
//   }

//   // Score options for best3 / best5
//   const scoreOptions = ladderType === "best3" ? ["2-0", "2-1"] : ["3-0", "3-1", "3-2"];

//   return (
//     <motion.div layout className="sm:px-8 sm:py-4 overflow-hidden">
//       <h3 className="mb-3">Enter the rank of the player you challenged</h3>

//       <div className="mb-2">
//         <p className="text-sm font-medium text-black">Please Select First :</p>
//       </div>

//       {/* Beat / Lost selection */}
//       <div className="flex items-center gap-4 flex-wrap mb-3">
//         <div className="flex items-center gap-2">
//           <Checkbox
//             id="beat"
//             checked={resultType === "beat"}
//             onCheckedChange={(val) => setResultType(val ? "beat" : "")}
//           />
//           <label htmlFor="beat" className="text-sm font-medium cursor-pointer">
//             Beat
//           </label>
//         </div>
//         <div className="flex items-center gap-2">
//           <Checkbox
//             id="lost"
//             checked={resultType === "lost"}
//             onCheckedChange={(val) => setResultType(val ? "lost" : "")}
//           />
//           <label htmlFor="lost" className="text-sm font-medium cursor-pointer">
//             Lost to
//           </label>
//         </div>
//       </div>

//       {/* Score selection for Best 3 / Best 5 */}
//       {(ladderType === "best3" || ladderType === "best5") && (
//         <div className="flex items-center gap-4 flex-wrap mb-3">
//           {scoreOptions.map((s) => (
//             <div key={s} className="flex items-center gap-2">
//               <Checkbox
//                 id={s}
//                 checked={score === s}
//                 onCheckedChange={(val) => setScore(val ? s : "")}
//               />
//               <label htmlFor={s} className="text-sm font-medium cursor-pointer">
//                 {s}
//               </label>
//             </div>
//           ))}
//         </div>
//       )}

//       <Input
//         value={selectedNumber}
//         readOnly
//         placeholder="Enter Rank"
//         className="mb-4 text-center font-mono w-80"
//       />

//       <div className="grid grid-cols-3 gap-1 mb-4 w-80">
//         {numberButtons.map((num) => (
//           <Button key={num} variant="outline" onClick={() => handleNumberClick(num)}>
//             {num}
//           </Button>
//         ))}
//       </div>

//       <div className="flex gap-1 w-80">
//         <Button variant="outline" onClick={handleBackspace}>
//           <ArrowLeft /> Backspace
//         </Button>
//         <Button variant="destructive" onClick={handleCancel} className="cursor-pointer">
//           <X className="w-4 h-4" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white"
//         >
//           Post Result
//         </Button>
//       </div>

//       {/* Confirm Dialog */}
//          <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//   <AlertDialogContent>
//     <AlertDialogHeader>
//       <AlertDialogTitle>Confirm Result 🎉</AlertDialogTitle>
//       <AlertDialogDescription>
//         {resultType === "beat" ? (
//           <>
//             Congratulations to{" "}
//             <span className="font-semibold text-green-700">
//               {selectedPlayer?.name || "You"}
//               {/* {selectedPlayer?.name ? selectedPlayer.name : "You"} */}
//             </span>{" "}
//             who beat{" "}
//             <span className="font-semibold text-purple-600">
//               {loserPlayer?.name || "opponent"}
//             </span>{" "}
//             {score && (
//               <>
//                 by <span className="font-semibold">{score}</span>{" "}
//               </>
//             )}
//             {/* to become club ranked number{" "}
//             <span className="font-semibold">{currentRank || "?"}</span>{" "} */}
//           </>
//         ) : (
//           <>
//             Congratulations to{" "}
//             <span className="font-semibold text-green-700">
//               {loserPlayer?.name || "opponent"}
//             </span>{" "}
//             who resisted the challenge of{" "}
//             <span className="font-semibold text-purple-600">
//               {selectedPlayer?.name || "You"}
//             </span>{" "}
//             {score && (
//               <>
//                 by <span className="font-semibold">{score}</span>{" "}
//               </>
//             )}
            
//           </>
//         )}
//       </AlertDialogDescription>
//     </AlertDialogHeader>
//     <AlertDialogFooter>
//       <AlertDialogCancel className="bg-red-100 hover:bg-red-200">
//         Cancel
//       </AlertDialogCancel>
//       <AlertDialogAction
//         onClick={confirmMove}
//         className="bg-green-600 hover:bg-green-700"
//       >
//         Confirm
//       </AlertDialogAction>
//     </AlertDialogFooter>
//   </AlertDialogContent>
//           </AlertDialog>


//     </motion.div>
//   );
// };

// export default MoveNumberInput;









// =========================

// "use client";

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast } from "react-toastify";
// import { ArrowLeft, X, CheckCircle, Loader2 } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox";
// import { movePlayer } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { useSearchParams } from "next/navigation";
// import { fetchUserActivity } from "@/redux/slices/activitySlice";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";

// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
// }) => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");

//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState(""); // Beat / Lost
//   const [score, setScore] = useState(""); // Best 3 / 5 scores

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   // User info
//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;

//   const players =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];
//   const ladderDetails =
//     useSelector((state) => state.player?.players?.[ladder_id]?.ladderDetails) || {};
//   const ladderType = ladderDetails?.type || "winlose";

//   // Find the player who was challenged (the rank entered in the input)
//   const challengedPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;

//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1000); // Reduced delay
//     return () => clearTimeout(timer);
//   }, []);

//   const handleNumberClick = (num) => {
//     // Limit input length for rank for better UI/UX
//     if (selectedNumber.length < 3) {
//         setSelectedNumber((prev) => prev + num);
//     }
//   };
  
//   const handleBackspace = () => setSelectedNumber((prev) => prev.slice(0, -1));
//   const handleCancel = () => onClose();

//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information (User/Ladder/Player ID).");
//       return;
//     }
//     if (!selectedNumber || isNaN(selectedNumber) || Number(selectedNumber) <= 0) {
//       toast.error("Please enter a valid rank number.");
//       return;
//     }
//     if (!resultType) {
//       toast.error("Please select 'Beat' or 'Lost to'.");
//       return;
//     }
//     if ((ladderType === "best3" || ladderType === "best5") && !score) {
//       toast.error("Please select the match score.");
//       return;
//     }

//     // Check if the rank exists in the current ladder
//     if (!challengedPlayer) {
//         toast.error(`Player with rank ${selectedNumber} not found.`);
//         return;
//     }

//     setShowConfirm(true);
//   };

//   const confirmMove = async () => {
//     try {
//       // Close dialog immediately to prevent user interaction while loading
//       setShowConfirm(false);
//       onClose(); 
//       setLoading(true);

//       const payload = {
//         user_id,
//         move_from_user_id: currentId,
//         move_to_rank: Number(selectedNumber),
//         ladder_id,
//         match_status: resultType,
//       };

//       if (ladderType === "best3" || ladderType === "best5") payload.score = score;

//       await dispatch(movePlayer(payload)).unwrap();
      
//       // Refresh data
//       await dispatch(fetchLeaderboard({ ladder_id }));
//       await dispatch(fetchUserActivity({ ladder_id }));

//       toast.success(
//         "Result submitted successfully! Rankings updated.",
//         { autoClose: 2000 }
//       );

//       // Reset state
//       setSelectedNumber("");
//       setResultType("");
//       setScore("");
//     } catch (err) {
//       toast.error(err?.message || "Failed to submit result.");
//     } finally {
//         setLoading(false); // Make sure to reset loading after success/error
//     }
//   };

//   // Score options for best3 / best5
//   const scoreOptions = ladderType === "best3" ? ["2-0", "2-1"] : ["3-0", "3-1", "3-2"];

//   if (localLoading) {
//     return (
//       // Skeleton adapted for dark mode
//       <div className="w-full max-w-lg mx-auto p-4 space-y-6 ">
//         <Skeleton className="h-6 w-3/4 bg-gray-700 rounded-lg" />
//         <Skeleton className="h-10 w-full bg-gray-700 rounded-lg" />
//         <div className="flex gap-4">
//             <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//             <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//         </div>
//         {(ladderType === "best3" || ladderType === "best5") && (
//             <Skeleton className="h-8 w-full bg-gray-700 rounded-lg" />
//         )}
//         <div className="grid grid-cols-3 gap-3">
//           {Array.from({ length: 12 }).map((_, i) => (
//             <Skeleton key={i} className="h-14 w-full bg-gray-700 rounded-lg" />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <motion.div 
//         layout 
//         className="px-2 md:px-6 overflow-hidden text-gray-100 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-md " // Dark mode text
//     >
//       <h3 className="mb-1 text-xl font-bold text-violet-200">
//         Record Match Result
//       </h3>

//       {/* Result Selection */}
//       <div className="mb-2 p-4 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-lg border border-gray-700 shadow-md">
//         <p className="text-lg font-medium mb-3 text-gray-300">
//           Select the Match Outcome
//         </p>
        
//         <div className="flex items-center h-2 gap-6 ">
//           {/* Beat Checkbox */}
//           <div className="flex items-center gap-2">
//             <Checkbox
//               id="beat"
//               checked={resultType === "beat"}
//               onCheckedChange={(val) => setResultType(val ? "beat" : "")}
//               className="border-green-300 data-[state=checked]:bg-green-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label htmlFor="beat" className="text-base font-medium cursor-pointer hover:text-green-400 transition-colors">
//               Beat (Move Up)
//             </label>
//           </div>
          
//           {/* Lost Checkbox */}
//           <div className="flex items-center gap-2 ">
//             <Checkbox
//               id="lost"
//               checked={resultType === "lost"}
//               onCheckedChange={(val) => setResultType(val ? "lost" : "")}
//               className="border-red-400 data-[state=checked]:bg-red-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label htmlFor="lost" className="text-base font-medium cursor-pointer hover:text-red-300 transition-colors">
//               Lost (Move Down)
//             </label>
//           </div>
//         </div>
//       </div>

//       {/* Score selection for Best 3 / Best 5 */}
//       {(ladderType === "best3" || ladderType === "best5") && (
//         <div className="mb-1 p-2 bg-gray-800 rounded-lg border border-gray-700 shadow-md">
//             <p className="text-sm font-medium mb-1 text-gray-300">
//               Select the Final Score ({ladderType === "best3" ? "Best of 3" : "Best of 5"}):
//             </p>
//             <div className="flex items-center gap-6 flex-wrap">
//               {scoreOptions.map((s) => (
//                 <div key={s} className="flex items-center gap-2">
//                   <Checkbox
//                     id={s}
//                     checked={score === s}
//                     onCheckedChange={(val) => setScore(val ? s : "")}
//                     className="border-violet-500 data-[state=checked]:bg-violet-600 data-[state=checked]:text-white"
//                   />
//                   <label htmlFor={s} className="text-base font-medium cursor-pointer hover:text-violet-400 transition-colors">
//                     {s}
//                   </label>
//                 </div>
//               ))}
//             </div>
//         </div>
//       )}

//       {/* Rank Input and Numpad */}
//       <div className="flex flex-col bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 md:flex-row gap-6 items-center md:items-start p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-2xl">
        
//         <div className="flex-1 w-full max-w-xs md:max-w-none">
//             <p className="text-lg font-medium mb-2 text-gray-300">
//                Enter Challenged Player's Rank
//             </p>
//             <Input
//                 value={selectedNumber}
//                 readOnly
//                 placeholder="---"
//                 className="mb-4 text-4xl text-center font-mono w-56 bg-gray-900 border-violet-500 text-violet-400 tracking-widest shadow-inner rounded-xl"
//             />
//              {challengedPlayer && (
//                 <p className="text-xl text-gray-100 mt-2">
//                     Player : <span className="font-semibold text-white">{challengedPlayer.name}</span>
//                 </p>
//              )}
//         </div>

//         {/* Numpad */}
//         <div className="flex-1 w-full max-w-xs grid grid-cols-3 gap-3">
//           {numberButtons.map((num) => (
//             <motion.button 
//                 key={num} 
//                 onClick={() => handleNumberClick(num)}
//                 whileHover={{ scale: 1.05, boxShadow: "0 0 10px rgba(139, 92, 246, 0.5)" }}
//                 whileTap={{ scale: 0.95 }}
//                 className="h-8 w-full bg-gray-700 text-gray-100 hover:bg-violet-600 transition-all duration-200 text-xl font-bold rounded-xl shadow-lg border border-gray-600"
//             >
//               {num}
//             </motion.button>
//           ))}
//         </div>
//       </div>
      
//       {/* Action Buttons */}
//       <div className="flex gap-3 mt-6">
//         <Button 
//             variant="outline" 
//             onClick={handleBackspace}
//             className="flex-1 bg-gray-700 text-gray-300 hover:bg-gray-600 border-gray-600 transition-all"
//         >
//           <ArrowLeft className="w-4 h-4 mr-1" /> Backspace
//         </Button>
//         <Button 
//             variant="destructive" 
//             onClick={handleCancel} 
//             className="flex-1 bg-red-600 hover:bg-red-700 transition-all text-white"
//         >
//           <X className="w-4 h-4 mr-1" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           disabled={!selectedNumber || !resultType}
//           // Premium Violet Gradient
//           className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           <CheckCircle className="w-4 h-4 mr-1" /> Post Result
//         </Button>
//       </div>

//       {/* Confirm Dialog (Styled for Dark Mode) */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent className="bg-gray-900 border-violet-500 text-gray-100">
//           <AlertDialogHeader>
//             <AlertDialogTitle className="text-2xl font-bold text-violet-400 flex items-center gap-2">
//                 <CheckCircle className="text-green-500 h-6 w-6" /> Confirm Match Result
//             </AlertDialogTitle>
//             <AlertDialogDescription className="text-gray-300 mt-4 leading-relaxed">
//                 {/* Dynamic Content based on resultType */}
//                 {resultType === "beat" ? (
//                     <p>
//                         You are reporting that <span className="font-bold text-green-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank})
//                         **beat** the player ranked **#{selectedNumber}** ({challengedPlayer?.name || "Opponent"}) 
//                         {score && <> with a score of <span className="font-bold text-yellow-400">{score}</span></>}.
//                         If confirmed, your rank will be updated.
//                     </p>
//                 ) : (
//                     <p>
//                         You are reporting that <span className="font-bold text-red-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank})
//                         **lost** to the player ranked **#{selectedNumber}** ({challengedPlayer?.name || "Opponent"}) 
//                         {score && <> with a score of <span className="font-bold text-yellow-400">{score}</span></>}.
//                         If confirmed, your current rank will remain or adjust based on ladder rules.
//                     </p>
//                 )}
//                 <p className="mt-4 font-semibold text-sm text-yellow-500">
//                     Please ensure the result is correct before confirming.
//                 </p>
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter className="mt-6">
//             <AlertDialogCancel className="bg-gray-700 hover:bg-gray-600 text-gray-300 border-gray-600">
//               Go Back
//             </AlertDialogCancel>
//             <AlertDialogAction
//               onClick={confirmMove}
//               className="bg-green-600 hover:bg-green-700 text-white font-semibold transition-all"
//             >
//               Confirm & Post
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>


//     </motion.div>
//   );
// };

// export default MoveNumberInput;









// ==================== 21-11-2025

// "use client";

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast } from "react-toastify";
// import { ArrowLeft, X, CheckCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox";
// import { movePlayer } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { useSearchParams } from "next/navigation";
// import { fetchUserActivity } from "@/redux/slices/activitySlice";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";

// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
// }) => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");

//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState(""); // Beat / Lost
//   const [score, setScore] = useState(""); // Best 3 / 5 scores

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   // User info
//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;

//   const players =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];
//   const ladderDetails =
//     useSelector((state) => state.player?.players?.[ladder_id]?.ladderDetails) || {};
//   const ladderType = ladderDetails?.type || "winlose";

//   // Find the player who was challenged (the rank entered in the input)
//   const challengedPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;

//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   const handleNumberClick = (num) => {
//     if (selectedNumber.length < 3) {
//       setSelectedNumber((prev) => prev + num);
//     }
//   };

//   const handleBackspace = () => setSelectedNumber((prev) => prev.slice(0, -1));
//   const handleCancel = () => onClose();

//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information (User/Ladder/Player ID).");
//       return;
//     }
//     if (!selectedNumber || isNaN(selectedNumber) || Number(selectedNumber) <= 0) {
//       toast.error("Please enter a valid rank number.");
//       return;
//     }
//     if (!resultType) {
//       toast.error("Please select 'Beat' or 'Lost to'.");
//       return;
//     }
//     if ((ladderType === "best3" || ladderType === "best5") && !score) {
//       toast.error("Please select the match score.");
//       return;
//     }

//     if (!challengedPlayer) {
//       toast.error(`Player with rank ${selectedNumber} not found.`);
//       return;
//     }

//     setShowConfirm(true);
//   };


// // Toastify is fix 
//   const confirmMove = async () => {
//     try {
//       onClose();
//       setLoading(true);

//       const payload = {
//         user_id,
//         move_from_user_id: currentId,
//         move_to_rank: Number(selectedNumber),
//         ladder_id,
//         match_status: resultType,
//       };

//       if (ladderType === "best3" || ladderType === "best5") payload.score = score;

//       await dispatch(movePlayer(payload)).unwrap();
//       await dispatch(fetchLeaderboard({ ladder_id }));
//       await dispatch(fetchUserActivity({ ladder_id }));

//       toast.success(
//         ladderType === "winlose"
//           ? resultType === "beat"
//             ? "Beat success!"
//             : "Lost success!"
//           : "Result submitted successfully!",
//         { autoClose: 1000 }
//       );

//       setSelectedNumber("");
//       setResultType("");
//       setScore("");
//     } catch (err) {
//       toast.error(err?.message || "Failed to submit result.");
//     }
//   };
  
 
// //  score options for ladderType = bestof3 or bestof5
//   const scoreOptions = ladderType === "best3" ? ["2-0", "2-1"] : ["3-0", "3-1", "3-2"];

//   if (localLoading) {
//     return (
//       <div className="w-full max-w-lg mx-auto p-4 space-y-6 ">
//         <Skeleton className="h-6 w-3/4 bg-gray-700 rounded-lg" />
//         <Skeleton className="h-10 w-full bg-gray-700 rounded-lg" />
//         <div className="flex gap-4">
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//         </div>
//         {(ladderType === "best3" || ladderType === "best5") && (
//           <Skeleton className="h-8 w-full bg-gray-700 rounded-lg" />
//         )}
//         <div className="grid grid-cols-3 gap-3">
//           {Array.from({ length: 12 }).map((_, i) => (
//             <Skeleton key={i} className="h-14 w-full bg-gray-700 rounded-lg" />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <motion.div
//       layout
//       className="px-2 md:px-6 overflow-hidden text-gray-100 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-md"
//     >
//       <h3 className="mb-1 text-xl font-bold text-violet-200">Record Match Result</h3>

//       {/* Result Selection */}
//       <div className="mb-2 p-4 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-lg border border-gray-700 shadow-md">
//         <p className="text-lg font-medium mb-3 text-gray-300">Select the Match Outcome</p>

//         <div className="flex items-center h-2 gap-6 ">
//           {/* Beat Checkbox */}
//           <div className="flex items-center gap-2">
//             <Checkbox
//               id="beat"
//               checked={resultType === "beat"}
//               onCheckedChange={(val) => setResultType(val ? "beat" : "")}
//               className="border-green-300 data-[state=checked]:bg-green-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label
//               htmlFor="beat"
//               className="text-base font-medium cursor-pointer hover:text-green-400 transition-colors"
//             >
//               Beat (Move Up)
//             </label>
//           </div>

//           {/* Lost Checkbox */}
//           <div className="flex items-center gap-2 ">
//             <Checkbox
//               id="lost"
//               checked={resultType === "lost"}
//               onCheckedChange={(val) => setResultType(val ? "lost" : "")}
//               className="border-red-400 data-[state=checked]:bg-red-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label
//               htmlFor="lost"
//               className="text-base font-medium cursor-pointer hover:text-red-300 transition-colors"
//             >
//               Lost (Move Down)
//             </label>
//           </div>
//         </div>
//       </div>

//       {/* Score selection for Best 3 / Best 5 */}
//       {(ladderType === "best3" || ladderType === "best5") && (
//         <div className="mb-1 p-2 bg-gray-800 rounded-lg border border-gray-700 shadow-md">
//           <p className="text-sm font-medium mb-1 text-gray-300">
//             Select the Final Score ({ladderType === "best3" ? "Best of 3" : "Best of 5"}):
//           </p>
//           <div className="flex items-center gap-6 flex-wrap">
//             {scoreOptions.map((s) => (
//               <div key={s} className="flex items-center gap-2">
//                 <Checkbox
//                   id={s}
//                   checked={score === s}
//                   onCheckedChange={(val) => setScore(val ? s : "")}
//                   className="border-violet-500 data-[state=checked]:bg-violet-600 data-[state=checked]:text-white"
//                 />
//                 <label
//                   htmlFor={s}
//                   className="text-base font-medium cursor-pointer hover:text-violet-400 transition-colors"
//                 >
//                   {s}
//                 </label>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Rank Input and Numpad */}
//       <div className="flex flex-col bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 md:flex-row gap-6 items-center md:items-start p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-2xl">
//         <div className="flex-1 w-full max-w-xs md:max-w-none">
//           <p className="text-lg font-medium mb-2 text-gray-300">Enter Challenged Player's Rank</p>
//           <Input
//             value={selectedNumber}
//             readOnly
//             placeholder="---"
//             className="mb-4 text-4xl text-center font-mono w-56 bg-gray-900 border-violet-500 text-violet-400 tracking-widest shadow-inner rounded-xl"
//           />
//           {challengedPlayer && (
//             <p className="text-xl text-gray-100 mt-2">
//               Player : <span className="font-semibold text-white">{challengedPlayer.name}</span>
//             </p>
//           )}
//         </div>

//         {/* Numpad */}
//         <div className="flex-1 w-full max-w-xs grid grid-cols-3 gap-3">
//           {numberButtons.map((num) => (
//             <motion.button
//               key={num}
//               onClick={() => handleNumberClick(num)}
//               whileHover={{ scale: 1.05, boxShadow: "0 0 10px rgba(139, 92, 246, 0.5)" }}
//               whileTap={{ scale: 0.95 }}
//               className="h-8 w-full bg-gray-700 text-gray-100 hover:bg-violet-600 transition-all duration-200 text-xl font-bold rounded-xl shadow-lg border border-gray-600"
//             >
//               {num}
//             </motion.button>
//           ))}
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex gap-3 mt-6">
//         <Button
//           variant="outline"
//           onClick={handleBackspace}
//           className="flex-1 bg-gray-700 text-gray-300 hover:bg-gray-600 border-gray-600 transition-all"
//         >
//           <ArrowLeft className="w-4 h-4 mr-1" /> Backspace
//         </Button>
//         <Button
//           variant="destructive"
//           onClick={handleCancel}
//           className="flex-1 bg-red-600 hover:bg-red-700 transition-all text-white"
//         >
//           <X className="w-4 h-4 mr-1" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           disabled={!selectedNumber || !resultType}
//           className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           <CheckCircle className="w-4 h-4 mr-1" /> Post Result
//         </Button>
//       </div>

//       {/* Confirm Dialog (Styled for Dark Mode) */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent className="bg-gray-900 border-violet-500 text-gray-100">
//           <AlertDialogHeader>
//             <AlertDialogTitle className="text-2xl font-bold text-violet-400 flex items-center gap-2">
//               <CheckCircle className="text-green-500 h-6 w-6" /> Confirm Match Result
//             </AlertDialogTitle>
//             <AlertDialogDescription className="text-gray-300 mt-4 leading-relaxed">
//               {resultType === "beat" ? (
//                 <p>
//                   You are reporting that{" "}
//                   <span className="font-bold text-green-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank}){" "}
//                   <strong>beat</strong> the player ranked <strong>#{selectedNumber}</strong> (
//                   {challengedPlayer?.name || "Opponent"})
//                   {score && (
//                     <>
//                       {" "}
//                       with a score of <span className="font-bold text-yellow-400">{score}</span>
//                     </>
//                   )}
//                   . If confirmed, your rank will be updated.
//                 </p>
//               ) : (
//                 <p>
//                   You are reporting that{" "}
//                   <span className="font-bold text-red-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank}){" "}
//                   <strong>lost</strong> to the player ranked <strong>#{selectedNumber}</strong> (
//                   {challengedPlayer?.name || "Opponent"})
//                   {score && (
//                     <>
//                       {" "}
//                       with a score of <span className="font-bold text-yellow-400">{score}</span>
//                     </>
//                   )}
//                   . If confirmed, your current rank will remain or adjust based on ladder rules.
//                 </p>
//               )}
//               <p className="mt-4 font-semibold text-sm text-yellow-500">
//                 Please ensure the result is correct before confirming.
//               </p>
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter className="mt-6">
//             <AlertDialogCancel className="bg-gray-700 hover:bg-gray-600 text-gray-300 border-gray-600">
//               Go Back
//             </AlertDialogCancel>
//             <AlertDialogAction
//               onClick={confirmMove}
//               className="bg-green-600 hover:bg-green-700 text-white font-semibold transition-all"
//             >
//               Confirm &amp; Post
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;










// =2.

// "use client";

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast } from "react-toastify";
// import { ArrowLeft, X, CheckCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox";
// import { movePlayer } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { useSearchParams } from "next/navigation";
// import { fetchUserActivity } from "@/redux/slices/activitySlice";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";

// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
// }) => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");

//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState(""); // Beat / Lost
//   const [score, setScore] = useState(""); // Best 3 / 5 scores

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   // User info
//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;

//   const players =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];
//   const ladderDetails =
//     useSelector((state) => state.player?.players?.[ladder_id]?.ladderDetails) || {};
//   const ladderType = ladderDetails?.type || "winlose";

//   // Find the player who was challenged (the rank entered in the input)
//   const challengedPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;

//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   const handleNumberClick = (num) => {
//     if (selectedNumber.length < 3) {
//       setSelectedNumber((prev) => prev + num);
//     }
//   };

//   const handleBackspace = () => setSelectedNumber((prev) => prev.slice(0, -1));
//   const handleCancel = () => onClose();

//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information (User/Ladder/Player ID).");
//       return;
//     }
//     if (!selectedNumber || isNaN(selectedNumber) || Number(selectedNumber) <= 0) {
//       toast.error("Please enter a valid rank number.");
//       return;
//     }
//     if (!resultType) {
//       toast.error("Please select 'Beat' or 'Lost to'.");
//       return;
//     }
//     if ((ladderType === "best3" || ladderType === "best5") && !score) {
//       toast.error("Please select the match score.");
//       return;
//     }

//     if (!challengedPlayer) {
//       toast.error(`Player with rank ${selectedNumber} not found.`);
//       return;
//     }

//     setShowConfirm(true);
//   };

//   const confirmMove = async () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information (User/Ladder/Player ID).");
//       setShowConfirm(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       // toast.success("Result submitted successfully! Rankings updated.", { autoClose: 2000 });

//       const payload = {
//         user_id,
//         move_from_user_id: currentId,
//         move_to_rank: Number(selectedNumber),
//         ladder_id,
//         match_status: resultType,
//       };

//       if (ladderType === "best3" || ladderType === "best5") payload.score = score;

//       await dispatch(movePlayer(payload)).unwrap();
//       await dispatch(fetchLeaderboard({ ladder_id }));
//       await dispatch(fetchUserActivity({ ladder_id }));

//       setShowConfirm(false);
   
//       // Reset fields for next input without needing refresh
//       setSelectedNumber("");
//       setResultType("");
//       setScore("");
//       onClose();
//     } catch (err) {
//       toast.error(err?.message || "Failed to submit result.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Score options for best3 / best5
//   const scoreOptions = ladderType === "best3" ? ["2-0", "2-1"] : ["3-0", "3-1", "3-2"];

//   if (localLoading) {
//     return (
//       <div className="w-full max-w-lg mx-auto p-4 space-y-6 ">
//         <Skeleton className="h-6 w-3/4 bg-gray-700 rounded-lg" />
//         <Skeleton className="h-10 w-full bg-gray-700 rounded-lg" />
//         <div className="flex gap-4">
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//         </div>
//         {(ladderType === "best3" || ladderType === "best5") && (
//           <Skeleton className="h-8 w-full bg-gray-700 rounded-lg" />
//         )}
//         <div className="grid grid-cols-3 gap-3">
//           {Array.from({ length: 12 }).map((_, i) => (
//             <Skeleton key={i} className="h-14 w-full bg-gray-700 rounded-lg" />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <motion.div
//       layout
//       className="px-2 md:px-6 overflow-hidden text-gray-100 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-md"
//     >
//       <h3 className="mb-1 text-xl font-bold text-violet-200">Record Match Result</h3>

//       {/* Result Selection */}
//       <div className="mb-2 p-4 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-lg border border-gray-700 shadow-md">
//         <p className="text-sm font-medium mb-3 text-gray-300">Select the Match Outcome</p>

//         <div className="flex items-center h-2 gap-6 ">
//           {/* Beat Checkbox */}
//           <div className="flex items-center gap-2">
//             <Checkbox
//               id="beat"
//               checked={resultType === "beat"}
//               onCheckedChange={(val) => setResultType(val ? "beat" : "")}
//               className="border-green-300 data-[state=checked]:bg-green-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label
//               htmlFor="beat"
//               className="text-base font-medium cursor-pointer hover:text-green-400 transition-colors"
//             >
//               Beat (Move Up)
//             </label>
//           </div>

//           {/* Lost Checkbox */}
//           <div className="flex items-center gap-2 ">
//             <Checkbox
//               id="lost"
//               checked={resultType === "lost"}
//               onCheckedChange={(val) => setResultType(val ? "lost" : "")}
//               className="border-red-400 data-[state=checked]:bg-red-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label
//               htmlFor="lost"
//               className="text-base font-medium cursor-pointer hover:text-red-300 transition-colors"
//             >
//               Lost (Move Down)
//             </label>
//           </div>
//         </div>
//       </div>

//       {/* Score selection for Best 3 / Best 5 */}
//       {(ladderType === "best3" || ladderType === "best5") && (
//         <div className="mb-1 p-2 bg-gray-800 rounded-lg border border-gray-700 shadow-md">
//           <p className="text-sm font-medium mb-1 text-gray-300">
//             Select the Final Score ({ladderType === "best3" ? "Best of 3" : "Best of 5"}):
//           </p>
//           <div className="flex items-center gap-6 flex-wrap">
//             {scoreOptions.map((s) => (
//               <div key={s} className="flex items-center gap-2">
//                 <Checkbox
//                   id={s}
//                   checked={score === s}
//                   onCheckedChange={(val) => setScore(val ? s : "")}
//                   className="border-violet-500 data-[state=checked]:bg-violet-600 data-[state=checked]:text-white"
//                 />
//                 <label
//                   htmlFor={s}
//                   className="text-base font-medium cursor-pointer hover:text-violet-400 transition-colors"
//                 >
//                   {s}
//                 </label>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Rank Input and Numpad */}
//       <div className="flex flex-col bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 md:flex-row gap-6 items-center md:items-start p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-2xl">
//         <div className="flex-1 w-full max-w-xs md:max-w-none">
//           <p className="text-lg font-medium mb-2 text-gray-300">Enter Challenged Player's Rank</p>
//           <Input
//             value={selectedNumber}
//             readOnly
//             placeholder="---"
//             className="mb-4 text-4xl text-center font-mono w-56 bg-gray-900 border-violet-500 text-violet-400 tracking-widest shadow-inner rounded-xl"
//           />
//           {challengedPlayer && (
//             <p className="text-xl text-gray-100 mt-2">
//               Player : <span className="font-semibold text-white">{challengedPlayer.name}</span>
//             </p>
//           )}
//         </div>

//         {/* Numpad */}
//         <div className="flex-1 w-full max-w-xs grid grid-cols-3 gap-3">
//           {numberButtons.map((num) => (
//             <motion.button
//               key={num}
//               onClick={() => handleNumberClick(num)}
//               whileHover={{ scale: 1.05, boxShadow: "0 0 10px rgba(139, 92, 246, 0.5)" }}
//               whileTap={{ scale: 0.95 }}
//               className="h-8 w-full bg-gray-700 text-gray-100 hover:bg-violet-600 transition-all duration-200 text-xl font-bold rounded-xl shadow-lg border border-gray-600"
//             >
//               {num}
//             </motion.button>
//           ))}
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex gap-3 mt-6">
//         <Button
//           variant="outline"
//           onClick={handleBackspace}
//           className="flex-1 bg-gray-700 text-gray-300 hover:bg-gray-600 border-gray-600 transition-all"
//         >
//           <ArrowLeft className="w-4 h-4 mr-1" /> Backspace
//         </Button>
//         <Button
//           variant="destructive"
//           onClick={handleCancel}
//           className="flex-1 bg-red-600 hover:bg-red-700 transition-all text-white"
//         >
//           <X className="w-4 h-4 mr-1" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           disabled={!selectedNumber || !resultType}
//           className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           <CheckCircle className="w-4 h-4 mr-1" /> Post Result
//         </Button>
//       </div>

//       {/* Confirm Dialog (Styled for Dark Mode) */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent className="bg-gray-900 border-violet-500 text-gray-100">
//           <AlertDialogHeader>
//             <AlertDialogTitle className="text-2xl font-bold text-violet-400 flex items-center gap-2">
//               <CheckCircle className="text-green-500 h-6 w-6" /> Confirm Match Result
//             </AlertDialogTitle>
//             <AlertDialogDescription className="text-gray-300 mt-4 leading-relaxed">
//               {resultType === "beat" ? (
//                 <p>
//                   You are reporting that{" "}
//                   <span className="font-bold text-green-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank}){" "}
//                   <strong>beat</strong> the player ranked <strong>#{selectedNumber}</strong> (
//                   {challengedPlayer?.name || "Opponent"})
//                   {score && (
//                     <>
//                       {" "}
//                       with a score of <span className="font-bold text-yellow-400">{score}</span>
//                     </>
//                   )}
//                   . If confirmed, your rank will be updated.
//                 </p>
//               ) : (
//                 <p>
//                   You are reporting that{" "}
//                   <span className="font-bold text-red-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank}){" "}
//                   <strong>lost</strong> to the player ranked <strong>#{selectedNumber}</strong> (
//                   {challengedPlayer?.name || "Opponent"})
//                   {score && (
//                     <>
//                       {" "}
//                       with a score of <span className="font-bold text-yellow-400">{score}</span>
//                     </>
//                   )}
//                   . If confirmed, your current rank will remain or adjust based on ladder rules.
//                 </p>
//               )}
//               <p className="mt-4 font-semibold text-sm text-yellow-500">
//                 Please ensure the result is correct before confirming.
//               </p>
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter className="mt-6">
//             <AlertDialogCancel className="bg-gray-700 hover:bg-gray-600 text-gray-300 border-gray-600">
//               Go Back
//             </AlertDialogCancel>
//             <AlertDialogAction
//               onClick={confirmMove}
//               className="bg-green-600 hover:bg-green-700 text-white font-semibold transition-all"
//             >
//               Confirm &amp; Post
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;









// =========================== 24/11/2025

// "use client";

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast } from "react-toastify";
// import { ArrowLeft, X, CheckCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox";
// import { movePlayer ,movePlayerBestOf5} from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { useSearchParams } from "next/navigation";
// import { fetchUserActivity } from "@/redux/slices/activitySlice";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";
// import PlayerBet from "./PlayerBet";

// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
// }) => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");

//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState(""); // Beat / Lost
//   const [score, setScore] = useState(""); // Best 3 / 5 scores
//   const [betDescription, setBetDescription] = useState("");

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;

//   const players =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];
//   const ladderDetails =
//     useSelector((state) => state.player?.players?.[ladder_id]?.ladderDetails) ||
//     {};
//   const ladderType = ladderDetails?.type || "winlose";

//   const challengedPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;

//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   const handleNumberClick = (num) => {
//     if (selectedNumber.length < 3) {
//       setSelectedNumber((prev) => prev + num);
//     }
//   };

//   const handleBackspace = () => setSelectedNumber((prev) => prev.slice(0, -1));
//   const handleCancel = () => onClose();

//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information (User/Ladder/Player ID).");
//       return;
//     }
//     if (!selectedNumber || isNaN(selectedNumber) || Number(selectedNumber) <= 0) {
//       toast.error("Please enter a valid rank number.");
//       return;
//     }
//     if (!resultType) {
//       toast.error("Please select 'Beat' or 'Lost to'.");
//       return;
//     }
//     if ((ladderType === "best3" || ladderType === "best5") && !score) {
//       toast.error("Please select the match score.");
//       return;
//     }

//     if (!challengedPlayer) {
//       toast.error(`Player with rank ${selectedNumber} not found.`);
//       return;
//     }

//     setShowConfirm(true);
//   };

//   const confirmMove = async () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information (User/Ladder/Player ID).");
//       setShowConfirm(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       const payload = {
//         user_id,
//         move_from_user_id: currentId,
//         move_to_rank: Number(selectedNumber),
//         ladder_id,
//         match_status: resultType,
//       };

//       if (ladderType === "best3" || ladderType === "best5") payload.score = score;

//       await dispatch(movePlayer(payload)).unwrap();
//       await dispatch(fetchLeaderboard({ ladder_id }));
//       await dispatch(fetchUserActivity({ ladder_id }));

//       setShowConfirm(false);

//       setSelectedNumber("");
//       setResultType("");
//       setScore("");
//       onClose();
//     } catch (err) {
//       toast.error(err?.message || "Failed to submit result.");
//     } finally {
//       setLoading(false);
//     }
//   };

  




// // const confirmMove = async () => {
// //   try {
// //     setLoading(true);

// //     const groupSize = 7; 

// //     // FIX ⭐ ensure numbers
// //     const currentRankNum = Number(currentRank);
// //     const selectedRankNum = Number(selectedNumber);

// //     const currentSection = Math.floor((currentRankNum - 1) / groupSize);
// //     const targetSection = Math.floor((selectedRankNum - 1) / groupSize);

// //     console.log("CHECK SECTION:", {
// //       currentRankNum,
// //       selectedRankNum,
// //       currentSection,
// //       targetSection
// //     });

// //     // ⭐ FIXED: section logic
// //     // if (currentSection !== targetSection) {
// //     //   toast.error("You cannot challenge a player from another section.");
// //     //   setShowConfirm(false);
// //     //   setLoading(false);
// //     //   return;
// //     // }

// //     const payload = {
// //       user_id,
// //       ladder_id,
// //       match_status: resultType,
// //       move_from_user_id: currentId,
// //       move_to_rank: selectedRankNum,
// //       move_from_rank: currentRankNum,
// //       bet_description: betDescription || "",
// //     };

// //     if (ladderType === "best3" || ladderType === "best5") {
// //       payload.score = score;
// //     }

// //     if (ladderType === "best5") {
// //       payload.type = "best5";
// //     }

// //     // ⭐ Correct API calls
// //     if (ladderType === "best5") {
// //       await dispatch(movePlayerBestOf5(payload)).unwrap();
// //     } else {
// //       await dispatch(movePlayer(payload)).unwrap();
// //     }

// //     await dispatch(fetchLeaderboard({ ladder_id }));
// //     await dispatch(fetchUserActivity({ ladder_id }));

// //     // RESET
// //     setShowConfirm(false);
// //     setSelectedNumber("");
// //     setResultType("");
// //     setBetDescription("");
// //     setScore("");
// //     onClose();
// //   } catch (err) {
// //     toast.error(err?.message || "Failed to submit result.");
// //   } finally {
// //     setLoading(false);
// //   }
// // };

  





















































// // const confirmMove = async () => {
// //   try {
// //     setLoading(true);
// //     const groupSize = 7; // Group size for sectioning
// //     // Convert ranks to 0-based for correct section comparison
// //     const currentSection = Math.floor((currentRank - 1) / groupSize);
// //     const targetSection = Math.floor((Number(selectedNumber) - 1) / groupSize);
// //     console.log('currentSection:', currentSection, 'targetSection:', targetSection); // Debugging check
// //     // Ensure both players are in the same section
// //     if (currentSection !== targetSection) {
// //       toast.error("You cannot challenge a player from another section.");
// //       setShowConfirm(false);
// //       setLoading(false);
// //       return;
// //     }
// //     const payload = {
// //       user_id,
// //       ladder_id,
// //       match_status: resultType,
// //       move_from_user_id: currentId,
// //       move_to_rank: Number(selectedNumber),
// //       move_from_rank: currentRank,
// //       bet_description: betDescription || "",
// //     };
// //     if (ladderType === "best3" || ladderType === "best5") {
// //       payload.score = score;
// //     }
// //     if (ladderType === "best5") {
// //       payload.type = "best5";
// //     }
// //     // ⭐ Best of 5 API
// //     if (ladderType === "best5") {
// //       await dispatch(movePlayerBestOf5(payload)).unwrap();
// //     }
// //     // ⭐ Best 3 + Win/Lose use normal API
// //     else {
// //       await dispatch(movePlayer(payload)).unwrap();
// //     }
// //     // ⭐ Refresh leaderboard + activity
// //     await dispatch(fetchLeaderboard({ ladder_id }));
// //     await dispatch(fetchUserActivity({ ladder_id }));
// //     // Reset state after the move
// //     setShowConfirm(false);
// //     setSelectedNumber("");
// //     setResultType("");
// //     setBetDescription("")
// //     setScore("");
// //     onClose();
// //   } catch (err) {
// //     toast.error(err?.message || "Failed to submit result.");
// //   } finally {
// //     setLoading(false);
// //   }
// // };



//   const scoreOptions =
//     ladderType === "best3" ? ["2-0", "2-1"] : ["3-0", "3-1", "3-2"];

//   if (localLoading) {
//     return (
//       <div className="w-full max-w-lg mx-auto p-4 space-y-6 ">
//         <Skeleton className="h-6 w-3/4 bg-gray-700 rounded-lg" />
//         <Skeleton className="h-10 w-full bg-gray-700 rounded-lg" />
//         <div className="flex gap-4">
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//         </div>
//         {(ladderType === "best3" || ladderType === "best5") && (
//           <Skeleton className="h-8 w-full bg-gray-700 rounded-lg" />
//         )}
//         <div className="grid grid-cols-3 gap-3">
//           {Array.from({ length: 12 }).map((_, i) => (
//             <Skeleton key={i} className="h-14 w-full bg-gray-700 rounded-lg" />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   return (
//     // <motion.div
//     //   layout
//     //   className="p-2 sm:p-4 md:px-6 overflow-hidden text-gray-100 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-md"
//     // >

//     <motion.div
//   layout
//   className="
//     p-2 sm:p-4 md:px-6
//     text-gray-100
//     bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800
//     rounded-md
//     max-h-[80vh]      /* Mobile height limit */
//     overflow-y-auto   /* SCROLL ENABLED */
//     scrollbar-thin    /* Optional nice slim scrollbar */
//     scrollbar-thumb-gray-600
//     scrollbar-track-transparent
//   "
// >

//       <h3 className="mb-2 text-xl sm:text-2xl font-bold text-violet-200 text-center">Record Match Result</h3>

//       {/* Result Selection */}
//       <div className="mb-3 p-3 sm:p-4 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-lg border border-gray-700 shadow-md">
//         <p className="text-sm font-medium mb-3 text-gray-300 text-center">Select the Match Outcome</p>
//         <div className="flex flex-col sm:flex-row items-center sm:justify-center gap-4">
//           {/* Beat Checkbox */}
//           <div className="flex items-center gap-2">
//             <Checkbox
//               id="beat"
//               checked={resultType === "beat"}
//               onCheckedChange={(val) => setResultType(val ? "beat" : "")}
//               className="border-green-300 data-[state=checked]:bg-green-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label
//               htmlFor="beat"
//               className="text-base font-medium cursor-pointer hover:text-green-400 transition-colors"
//             >
//               Beat
//             </label>
//           </div>
//           {/* Lost Checkbox */}
//           <div className="flex items-center gap-2">
//             <Checkbox
//             disabled
//               id="lost"
//               checked={resultType === "lost"}
//               onCheckedChange={(val) => setResultType(val ? "lost" : "")}
//               className="border-red-400 data-[state=checked]:bg-red-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label
//               htmlFor="lost"
//               className="text-base font-medium cursor-pointer hover:text-red-300 transition-colors"
//             >
//               Lost
//             </label>
//           </div>

//           <div>
//             <PlayerBet
//   betDescription={betDescription}
//   setBetDescription={setBetDescription}
// />
//           </div>
//         </div>
//       </div>

//       {/* Score selection for Best 3 / Best 5 */}
//       {(ladderType === "best3" || ladderType === "best5") && (
//         <div className="mb-2 p-3 sm:p-4 bg-gray-800 rounded-lg border border-gray-700 shadow-md">
//           <p className="text-sm font-medium mb-2 text-gray-300 text-center">
//             Select the Final Score ({ladderType === "best3" ? "Best of 3" : "Best of 5"}):
//           </p>
//           <div className="flex flex-wrap items-center justify-center gap-4">
//             {scoreOptions.map((s) => (
//               <div key={s} className="flex items-center gap-2">
//                 <Checkbox
//                   id={s}
//                   checked={score === s}
//                   onCheckedChange={(val) => setScore(val ? s : "")}
//                   className="border-violet-500 data-[state=checked]:bg-violet-600 data-[state=checked]:text-white"
//                 />
//                 <label
//                   htmlFor={s}
//                   className="text-base font-medium cursor-pointer hover:text-violet-400 transition-colors"
//                 >
//                   {s}
//                 </label>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Rank Input and Numpad */}
//       <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center md:items-start p-3 md:p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-2xl">
//         <div className="w-full max-w-xs md:max-w-none">
//           <p className="text-lg font-medium mb-2 text-gray-300 text-center md:text-left">Enter Challenged Player's Rank</p>
//           <Input
//             value={selectedNumber}
//             readOnly
//             placeholder="---"
//             className="mb-3 sm:mb-4 text-4xl text-center font-mono w-full max-w-[180px] sm:max-w-[220px] bg-gray-900 border-violet-500 text-violet-400 tracking-widest shadow-inner rounded-xl"
//           />
//           {challengedPlayer && (
//             <p className="text-base sm:text-xl text-gray-100 mt-2 text-center md:text-left">
//               Player: <span className="font-semibold text-white">{challengedPlayer.name}</span>
//             </p>
//           )}
//         </div>
//         {/* Numpad */}
//         <div className="w-full max-w-xs grid grid-cols-3 gap-2 sm:gap-3">
//           {numberButtons.map((num) => (
//             <motion.button
//               key={num}
//               onClick={() => handleNumberClick(num)}
//               whileHover={{ scale: 1.05, boxShadow: "0 0 10px rgba(139, 92, 246, 0.5)" }}
//               whileTap={{ scale: 0.95 }}
//               className="h-10 w-full bg-gray-700 text-gray-100 hover:bg-violet-600 transition-all duration-200 text-xl font-bold rounded-xl shadow-lg border border-gray-600"
//             >
//               {num}
//             </motion.button>
//           ))}
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex flex-col sm:flex-row gap-3 mt-6">
//         <Button
//           variant="outline"
//           onClick={handleBackspace}
//           className="w-full sm:w-auto bg-gray-700 text-gray-300 hover:bg-gray-600 border-gray-600 transition-all text-base"
//         >
//           <ArrowLeft className="w-4 h-4 mr-1" /> Backspace
//         </Button>
//         <Button
//           variant="destructive"
//           onClick={handleCancel}
//           className="w-full sm:w-auto bg-red-600 hover:bg-red-700 transition-all text-white text-base"
//         >
//           <X className="w-4 h-4 mr-1" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           disabled={!selectedNumber || !resultType}
//           className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold transition-all shadow-lg text-base disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           <CheckCircle className="w-4 h-4 mr-1" /> Post Result
//         </Button>
//       </div>

//       {/* Confirm Dialog (Styled for Dark Mode) */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent className="bg-gray-900 border-violet-500 text-gray-100">
//           <AlertDialogHeader>
//             <AlertDialogTitle className="text-2xl font-bold text-violet-400 flex items-center gap-2">
//               <CheckCircle className="text-green-500 h-6 w-6" /> Confirm Match Result
//             </AlertDialogTitle>
//             <AlertDialogDescription className="text-gray-300 mt-4 leading-relaxed">
//               {resultType === "beat" ? (
//                 <p>
//                   You are reporting that{" "}
//                   <span className="font-bold text-green-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank}){" "}
//                   <strong>beat</strong> the player ranked <strong>#{selectedNumber}</strong> (
//                   {challengedPlayer?.name || "Opponent"})
//                   {score && (
//                     <>
//                       {" "}
//                       with a score of <span className="font-bold text-yellow-400">{score}</span>
//                     </>
//                   )}
//                   . If confirmed, your rank will be updated.
//                 </p>
//               ) : (
//                 <p>
//                   You are reporting that{" "}
//                   <span className="font-bold text-red-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank}){" "}
//                   <strong>lost</strong> to the player ranked <strong>#{selectedNumber}</strong> (
//                   {challengedPlayer?.name || "Opponent"})
//                   {score && (
//                     <>
//                       {" "}
//                       with a score of <span className="font-bold text-yellow-400">{score}</span>
//                     </>
//                   )}
//                   . If confirmed, your current rank will remain or adjust based on ladder rules.
//                 </p>
//               )}
//               <p className="mt-4 font-semibold text-sm text-yellow-500">
//                 Please ensure the result is correct before confirming.
//               </p>
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter className="mt-6 flex flex-col sm:flex-row gap-3">
//             <AlertDialogCancel className="w-full sm:w-auto bg-gray-700 hover:bg-gray-600 text-gray-300 border-gray-600">
//               Go Back
//             </AlertDialogCancel>
//             <AlertDialogAction
//               onClick={confirmMove}
//               className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold transition-all"
//             >
//               Confirm &amp; Post
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;









// =========================
// "use client";
// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast } from "react-toastify";
// import { ArrowLeft, X, CheckCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox";
// import { movePlayer ,movePlayerBestOf5} from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { useSearchParams } from "next/navigation";
// import { fetchUserActivity } from "@/redux/slices/activitySlice";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";
// import PlayerBet from "./PlayerBet";
// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
// }) => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");
//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState(""); // Beat / Lost
//   const [score, setScore] = useState(""); // Best 3 / 5 scores
//   const [betDescription, setBetDescription] = useState("");
//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;
//   const players =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];
//   const ladderDetails =
//     useSelector((state) => state.player?.players?.[ladder_id]?.ladderDetails) ||
//     {};
//   const ladderType = ladderDetails?.type || "winlose";
//   const challengedPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;
//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1000);
//     return () => clearTimeout(timer);
//   }, []);
//   const handleNumberClick = (num) => {
//     if (selectedNumber.length < 3) {
//       setSelectedNumber((prev) => prev + num);
//     }
//   };
//   const handleBackspace = () => setSelectedNumber((prev) => prev.slice(0, -1));
//   const handleCancel = () => onClose();
//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information (User/Ladder/Player ID).");
//       return;
//     }
//     if (!selectedNumber || isNaN(selectedNumber) || Number(selectedNumber) <= 0) {
//       toast.error("Please enter a valid rank number.");
//       return;
//     }
//     if (!resultType) {
//       toast.error("Please select 'Beat' or 'Lost to'.");
//       return;
//     }
//     if ((ladderType === "best3" || ladderType === "best5") && !score) {
//       toast.error("Please select the match score.");
//       return;
//     }
//     if (!challengedPlayer) {
//       toast.error(`Player with rank ${selectedNumber} not found.`);
//       return;
//     }
//     setShowConfirm(true);
//   };
 
// const confirmMove = async () => {
//   if (!user_id || !ladder_id || !currentId) {
//     toast.error("Missing required information (User/Ladder/Player ID).");
//     setShowConfirm(false);
//     return;
//   }
//   try {
//     setLoading(true);
//     const payload = {
//       user_id,
//       ladder_id,
//       match_status: resultType,
//       move_from_user_id: currentId,
//       move_to_rank: Number(selectedNumber),
//       move_from_rank: currentRank,
//       score,
//       bet: betDescription || "",
//     };
//     // ⭐ BEST OF 5 → ONLY this API will fire
//     if (ladderType === "best5") {
//       await dispatch(movePlayerBestOf5(payload)).unwrap();
//     }
//     // ⭐ BEST OF 3 or WIN/LOSE → Only normal API fires
//     else {
//       await dispatch(movePlayer(payload)).unwrap();
//     }
//     // ⭐ Refresh after success
//     await dispatch(fetchLeaderboard({ ladder_id }));
//     await dispatch(fetchUserActivity({ ladder_id }));
//     // Reset
//     setShowConfirm(false);
//     setSelectedNumber("");
//     setResultType("");
//     setScore("");
//     setBetDescription("");
//     onClose();
//   } catch (err) {
//     toast.error(err?.message || "Failed to submit result.");
//   } finally {
//     setLoading(false);
//   }
// };
//   const scoreOptions =
//     ladderType === "best3" ? ["2-0", "2-1"] : ["3-0", "3-1", "3-2"];
//   if (localLoading) {
//     return (
//       <div className="w-full max-w-lg mx-auto p-4 space-y-6 ">
//         <Skeleton className="h-6 w-3/4 bg-gray-700 rounded-lg" />
//         <Skeleton className="h-10 w-full bg-gray-700 rounded-lg" />
//         <div className="flex gap-4">
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//           <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
//         </div>
//         {(ladderType === "best3" || ladderType === "best5") && (
//           <Skeleton className="h-8 w-full bg-gray-700 rounded-lg" />
//         )}
//         <div className="grid grid-cols-3 gap-3">
//           {Array.from({ length: 12 }).map((_, i) => (
//             <Skeleton key={i} className="h-14 w-full bg-gray-700 rounded-lg" />
//           ))}
//         </div>
//       </div>
//     );
//   }
//   return (
//     // <motion.div
//     //   layout
//     //   className="p-2 sm:p-4 md:px-6 overflow-hidden text-gray-100 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-md"
//     // >
//     <motion.div
//   layout
//   className="
//     p-2 sm:p-4 md:px-6
//     text-gray-100
//     bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800
//     rounded-md
//     max-h-[80vh]      /* Mobile height limit */
//     overflow-y-auto   /* SCROLL ENABLED */
//     scrollbar-thin    /* Optional nice slim scrollbar */
//     scrollbar-thumb-gray-600
//     scrollbar-track-transparent
//   "
// >
//       <h3 className="mb-2 text-xl sm:text-2xl font-bold text-violet-200 text-center">Record Match Result</h3>
//       {/* Result Selection */}
//       <div className="mb-3 p-3 sm:p-4 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 rounded-lg border border-gray-700 shadow-md">
//         <p className="text-sm font-medium mb-3 text-gray-300 text-center">Select the Match Outcome</p>
//         <div className="flex flex-col sm:flex-row items-center sm:justify-center gap-4">
//           {/* Beat Checkbox */}
//           <div className="flex items-center gap-2">
//             <Checkbox
//               id="beat"
//               checked={resultType === "beat"}
//               onCheckedChange={(val) => setResultType(val ? "beat" : "")}
//               className="border-green-300 data-[state=checked]:bg-green-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label
//               htmlFor="beat"
//               className="text-base font-medium cursor-pointer hover:text-green-400 transition-colors"
//             >
//               Beat
//             </label>
//           </div>
//           {/* Lost Checkbox */}
//           <div className="flex items-center gap-2">
//             <Checkbox
//             disabled
//               id="lost"
//               checked={resultType === "lost"}
//               onCheckedChange={(val) => setResultType(val ? "lost" : "")}
//               className="border-red-400 data-[state=checked]:bg-red-500 data-[state=checked]:text-white w-5 h-5"
//             />
//             <label
//               htmlFor="lost"
//               className="text-base font-medium cursor-pointer hover:text-red-300 transition-colors"
//             >
//               Lost
//             </label>
//           </div>
//           <div>
//             <PlayerBet
//   betDescription={betDescription}
//   setBetDescription={setBetDescription}
// />
//           </div>
//         </div>
//       </div>
//       {/* Score selection for Best 3 / Best 5 */}
//       {(ladderType === "best3" || ladderType === "best5") && (
//         <div className="mb-2 p-3 sm:p-4 bg-gray-800 rounded-lg border border-gray-700 shadow-md">
//           <p className="text-sm font-medium mb-2 text-gray-300 text-center">
//             Select the Final Score ({ladderType === "best3" ? "Best of 3" : "Best of 5"}):
//           </p>
//           <div className="flex flex-wrap items-center justify-center gap-4">
//             {scoreOptions.map((s) => (
//               <div key={s} className="flex items-center gap-2">
//                 <Checkbox
//                   id={s}
//                   checked={score === s}
//                   onCheckedChange={(val) => setScore(val ? s : "")}
//                   className="border-violet-500 data-[state=checked]:bg-violet-600 data-[state=checked]:text-white"
//                 />
//                 <label
//                   htmlFor={s}
//                   className="text-base font-medium cursor-pointer hover:text-violet-400 transition-colors"
//                 >
//                   {s}
//                 </label>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//       {/* Rank Input and Numpad */}
//       <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center md:items-start p-3 md:p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-2xl">
//         <div className="w-full max-w-xs md:max-w-none">
//           <p className="text-lg font-medium mb-2 text-gray-300 text-center md:text-left">Enter Challenged Player's Rank</p>
//           <Input
//             value={selectedNumber}
//             readOnly
//             placeholder="---"
//             className="mb-3 sm:mb-4 text-4xl text-center font-mono w-full max-w-[180px] sm:max-w-[220px] bg-gray-900 border-violet-500 text-violet-400 tracking-widest shadow-inner rounded-xl"
//           />
//           {challengedPlayer && (
//             <p className="text-base sm:text-xl text-gray-100 mt-2 text-center md:text-left">
//               Player: <span className="font-semibold text-white">{challengedPlayer.name}</span>
//             </p>
//           )}
//         </div>
//         {/* Numpad */}
//         <div className="w-full max-w-xs grid grid-cols-3 gap-2 sm:gap-3">
//           {numberButtons.map((num) => (
//             <motion.button
//               key={num}
//               onClick={() => handleNumberClick(num)}
//               whileHover={{ scale: 1.05, boxShadow: "0 0 10px rgba(139, 92, 246, 0.5)" }}
//               whileTap={{ scale: 0.95 }}
//               className="h-10 w-full bg-gray-700 text-gray-100 hover:bg-violet-600 transition-all duration-200 text-xl font-bold rounded-xl shadow-lg border border-gray-600"
//             >
//               {num}
//             </motion.button>
//           ))}
//         </div>
//       </div>
//       {/* Action Buttons */}
//       <div className="flex flex-col sm:flex-row gap-3 mt-6">
//         <Button
//           variant="outline"
//           onClick={handleBackspace}
//           className="w-full sm:w-auto bg-gray-700 text-gray-300 hover:bg-gray-600 border-gray-600 transition-all text-base"
//         >
//           <ArrowLeft className="w-4 h-4 mr-1" /> Backspace
//         </Button>
//         <Button
//           variant="destructive"
//           onClick={handleCancel}
//           className="w-full sm:w-auto bg-red-600 hover:bg-red-700 transition-all text-white text-base"
//         >
//           <X className="w-4 h-4 mr-1" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           disabled={!selectedNumber || !resultType}
//           className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold transition-all shadow-lg text-base disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           <CheckCircle className="w-4 h-4 mr-1" /> Post Result
//         </Button>
//       </div>
//       {/* Confirm Dialog (Styled for Dark Mode) */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent className="bg-gray-900 border-violet-500 text-gray-100">
//           <AlertDialogHeader>
//             <AlertDialogTitle className="text-2xl font-bold text-violet-400 flex items-center gap-2">
//               <CheckCircle className="text-green-500 h-6 w-6" /> Confirm Match Result
//             </AlertDialogTitle>
//             <AlertDialogDescription className="text-gray-300 mt-4 leading-relaxed">
//               {resultType === "beat" ? (
//                 <p>
//                   You are reporting that{" "}
//                   <span className="font-bold text-green-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank}){" "}
//                   <strong>beat</strong> the player ranked <strong>#{selectedNumber}</strong> (
//                   {challengedPlayer?.name || "Opponent"})
//                   {score && (
//                     <>
//                       {" "}
//                       with a score of <span className="font-bold text-yellow-400">{score}</span>
//                     </>
//                   )}
//                   . If confirmed, your rank will be updated.
//                 </p>
//               ) : (
//                 <p>
//                   You are reporting that{" "}
//                   <span className="font-bold text-red-400">{selectedPlayer?.name || "You"}</span> (Current Rank: {currentRank}){" "}
//                   <strong>lost</strong> to the player ranked <strong>#{selectedNumber}</strong> (
//                   {challengedPlayer?.name || "Opponent"})
//                   {score && (
//                     <>
//                       {" "}
//                       with a score of <span className="font-bold text-yellow-400">{score}</span>
//                     </>
//                   )}
//                   . If confirmed, your current rank will remain or adjust based on ladder rules.
//                 </p>
//               )}
//               <p className="mt-4 font-semibold text-sm text-yellow-500">
//                 Please ensure the result is correct before confirming.
//               </p>
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter className="mt-6 flex flex-col sm:flex-row gap-3">
//             <AlertDialogCancel className="w-full sm:w-auto bg-gray-700 hover:bg-gray-600 text-gray-300 border-gray-600">
//               Go Back
//             </AlertDialogCancel>
//             <AlertDialogAction
//               onClick={confirmMove}
//               className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold transition-all"
//             >
//               Confirm &amp; Post
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };
// export default MoveNumberInput;









// ======================== ==>

  "use client";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { ArrowLeft, X, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { movePlayer, movePlayerBestOf5 } from "@/redux/slices/playerMovingSlice";
import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
import { useSearchParams } from "next/navigation";
import { fetchUserActivity } from "@/redux/slices/activitySlice";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import PlayerBet from "./PlayerBet";

const MoveNumberInput = ({
  onClose = () => {},
  currentId = null,
  currentRank = null,
  setLoading,
  selectedPlayer = {},
}) => {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const ladder_id = searchParams.get("ladder_id");
  
  // States
  const [selectedNumber, setSelectedNumber] = useState("");
  const [localLoading, setLocalLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [resultType, setResultType] = useState("");
  const [score, setScore] = useState("");
  const [betDescription, setBetDescription] = useState("");
  const [showSectionAlert, setShowSectionAlert] = useState(false);
  
  const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  
  // Selectors
  const user = useSelector((state) => state?.user?.user || {});
  const user_id = user?.id;
  const players = useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];
  const ladderDetails = useSelector((state) => state.player?.players?.[ladder_id]?.ladderDetails) || {};
  const ladderType = ladderDetails?.type;
 
  const challengedPlayer = players.find((p) => p.rank === Number(selectedNumber)) || null;

  const preset = useSelector((state) => state.gradebar?.preset) || 6;


  // Loading skeleton
  useEffect(() => {
    const timer = setTimeout(() => setLocalLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Event Handlers
  const handleNumberClick = (num) => {
    if (selectedNumber.length < 3) {
      setSelectedNumber((prev) => prev + num);
    }
  };

  const handleBackspace = () => setSelectedNumber((prev) => prev.slice(0, -1));
  const handleCancel = () => onClose();

  const resetForm = () => {
    setSelectedNumber("");
    setResultType("");
    setScore("");
    setBetDescription("");
  };

  // ✅ FIXED: Correct payload structure
  const confirmMove = async () => {
    console.log("🔥 Starting confirmMove...");
    
    if (!user_id || !ladder_id || !currentId) {
      toast.error("Missing required information.");
      setShowConfirm(false);
      return;
    }

    try {
      setLoading(true);
      
      // ✅ PERFECT Payload for each API
      let payload;
      
      if (ladderType === "best5") {
        // Best of 5 API payload (NO move_from_user_id)
        payload = {
          ladder_id,
          match_status: resultType,
          user_id,
          move_to_rank: Number(selectedNumber),
          score,
          move_from_rank: currentRank,
          bet: betDescription || "",
        };
        
        const result = await dispatch(movePlayerBestOf5(payload)).unwrap();
        
      } else {
        // Normal API payload (WITH move_from_user_id)
        payload = {
          user_id,
          ladder_id,
          match_status: resultType,
          move_from_user_id: currentId,
          move_to_rank: Number(selectedNumber),
          move_from_rank: currentRank,
          score,
        };
        
        
        await dispatch(movePlayer(payload)).unwrap();
      }

      // Refresh data
      await Promise.all([
        dispatch(fetchLeaderboard({ ladder_id })),
        dispatch(fetchUserActivity({ ladder_id })),
      ]);

      toast.success("Result posted successfully! ");
      
      setShowConfirm(false);
      resetForm();
      onClose();

    } catch (err) {
      console.error("Error Details:", err);
      toast.error(err?.message || "Result Already Posted" );
    } finally {
      setLoading(false);
    }
  };


// ==================== new handle enter funtionality changes ==================

const handleEnter = () => {
  if (!user_id || !ladder_id || !currentId) {
    toast.error("Missing required information.");
    return;
  }

  if (!selectedNumber || isNaN(selectedNumber) || Number(selectedNumber) <= 0) {
    toast.error("Please enter a valid rank number.");
    return;
  }

  if (!resultType) {
    toast.error("Please select 'Beat' or 'Lost'.");
    return;
  }

  if ((ladderType === "best3" || ladderType === "best5") && !score) {
    toast.error("Please select the match score.");
    return;
  }

  if (!challengedPlayer) {
    toast.error(`Player with rank ${selectedNumber} not found.`);
    return;
  }

  const currentPlayer = players.find(
    (p) => String(p.id) === String(currentId)
  );

  if (!currentPlayer) {
    toast.error("Current player not found.");
    return;
  }

  // ✅ ✅ REAL SECTION BY RANK (NOT BY FIELD)
  const currentSectionIndex = Math.floor(
    (Number(currentPlayer.rank) - 1) / Number(preset)
  );

  const targetSectionIndex = Math.floor(
    (Number(challengedPlayer.rank) - 1) / Number(preset)
  );

  // ❌ BLOCK CROSS-SECTION
  if (currentSectionIndex !== targetSectionIndex) {
    setShowSectionAlert(true);
    return;
  }

  // ✅ ALLOW SAME SECTION
  setShowConfirm(true);
};


  // FIXED Score options
  const scoreOptions = ladderType === "best3" 
    ? ["2-0", "2-1"] 
    : ladderType === "best5" 
      ? ["3-0", "3-1", "3-2"] 
      : [];

  if (localLoading) {
    return (
      <div className="w-full max-w-lg mx-auto p-4 space-y-6">
        <Skeleton className="h-6 w-3/4 bg-gray-700 rounded-lg" />
        <Skeleton className="h-10 w-full bg-gray-700 rounded-lg" />
        <div className="flex gap-4">
          <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
          <Skeleton className="h-8 w-1/2 bg-gray-700 rounded-lg" />
        </div>
        {(ladderType === "best3" || ladderType === "best5") && (
          <Skeleton className="h-8 w-full bg-gray-700 rounded-lg" />
        )}
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full bg-gray-700 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
  <motion.div
    layout
    className="
      w-full
      max-w-[95vw] sm:max-w-xl md:max-w-2xl lg:max-w-3xl
      mx-auto
      p-3 sm:p-5 md:p-6
      text-gray-100
      rounded-xl
      max-h-[60vh]
      overflow-y-auto
      scrollbar-thin
      scrollbar-thumb-gray-600
      scrollbar-track-transparent
      h-[30vh]
    "
  >
    <h3 className="mb-4 text-xl sm:text-2xl font-bold text-violet-200 text-center">
      Record Match Result
    </h3>

    {/* Result Selection */}
    <div className="mb-4 p-4 bg-gray-900/70 rounded-xl border border-gray-700 shadow-md">
      <p className="text-sm font-medium mb-4 text-gray-300 text-center">
        Select the Match Outcome
      </p>

      <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-center gap-4">
       
       <div className="flex items-center justify-between mx-auto gap-8">
         <div className="flex items-center gap-2">
          <Checkbox
            id="beat"
            checked={resultType === "beat"}
            onCheckedChange={(val) => setResultType(val ? "beat" : "")}
            className="border-green-300 data-[state=checked]:bg-green-500"
          />
          <label htmlFor="beat" className="text-base font-medium cursor-pointer">
            Beat
          </label>
        </div>

           <div className="flex items-center gap-2">
          <Checkbox
            id="lost"
            checked={resultType === "lost"}
            onCheckedChange={(val) => setResultType(val ? "lost" : "")}
            className="border-red-300 data-[state=checked]:bg-red-500"
          />
          <label htmlFor="lost" className="text-base font-medium cursor-pointer">
            Lost
          </label>
        </div>
       </div>

        <PlayerBet betDescription={betDescription} setBetDescription={setBetDescription} />
      </div>
    </div>

    {/* Score Selection */}
    {(ladderType === "best3" || ladderType === "best5") && (
      <div className="mb-4 p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-md">
        <p className="text-sm font-medium mb-3 text-gray-300 text-center">
          Select Final Score ({ladderType === "best3" ? "Best of 3" : "Best of 5"})
        </p>

        <div className="flex sm:flex justify-center gap-2">
          {scoreOptions.map((s) => (
            <div key={s} className="flex items-center gap-2">
              <Checkbox
                id={s}
                checked={score === s}
                onCheckedChange={(val) => setScore(val ? s : "")}
                className="border-violet-500 data-[state=checked]:bg-violet-600"
              />
              <label htmlFor={s} className="text-base font-medium cursor-pointer">
                {s}
              </label>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Rank Input + Numpad */}
    <div className="flex flex-col md:flex-row gap-5 md:gap-8 items-center p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-xl">
      {/* Input */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start">
        <p className="text-base font-medium mb-2 text-gray-300">
          Enter Challenged Rank
        </p>

        <Input
          value={selectedNumber}
          readOnly
          placeholder="---"
          className="
            mb-3
            text-3xl sm:text-4xl
            text-center
            font-mono
            w-full
            max-w-[180px]
            bg-gray-900
            border-violet-500
            text-violet-400
            tracking-widest
            rounded-xl
          "
        />

        {challengedPlayer && (
          <p className="text-base text-gray-100 mt-1">
            Player: <span className="font-semibold">{challengedPlayer.name}</span>
          </p>
        )}
      </div>

      {/* Numpad */}
      <div className="w-full md:w-1/2 max-w-xs grid grid-cols-3 gap-3">
        {numberButtons.map((num) => (
          <motion.button
            key={num}
            onClick={() => handleNumberClick(num)}
            style={{ touchAction: "manipulation" }}
            whileTap={{ scale: 0.95 }}
            className="
              h-12
              w-full
              bg-gray-700
              text-gray-100
              hover:bg-violet-600
              transition-all
              text-xl
              font-bold
              rounded-xl
              shadow-lg
              border
              border-gray-600
            "
          >
            {num}
          </motion.button>
        ))}
      </div>
    </div>

    {/* Action Buttons */}
    <div className="flex flex-col sm:flex-row gap-3 mt-6">
      <Button
        variant="outline"
        onClick={handleBackspace}
        className="w-full sm:w-auto bg-gray-700 text-gray-300"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Backspace
      </Button>

      <Button
        variant="destructive"
        onClick={handleCancel}
        className="w-full sm:w-auto"
      >
        <X className="w-4 h-4 mr-1" /> Cancel
      </Button>

      <Button
        onClick={handleEnter}
        disabled={
          !selectedNumber ||
          !resultType ||
          ((ladderType === "best3" || ladderType === "best5") && !score)
        }
        className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold"
      >
        <CheckCircle className="w-4 h-4 mr-1" /> Post Result
      </Button>
    </div>


    {/* Confirm Dialog */}
    <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
      <AlertDialogContent className="bg-gray-900 border-violet-500 text-gray-100 w-[92vw] sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-bold text-violet-400 flex items-center gap-2">
            <CheckCircle className="text-green-500 h-5 w-5" /> Confirm Result
          </AlertDialogTitle>

          <AlertDialogDescription className="text-gray-300 mt-3 text-sm">
            You are confirming the result for rank <b>#{selectedNumber}</b>.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-5 flex flex-col sm:flex-row gap-3">
          <AlertDialogCancel className="w-full text-gray-800 sm:w-auto">
            Go Back
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={confirmMove}
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700"
          >
            Confirm & Post
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>



        {/* ❌ DIFFERENT SECTION ALERT */}
<AlertDialog open={showSectionAlert} onOpenChange={setShowSectionAlert}>
  <AlertDialogContent className="bg-gray-900 border-red-500 text-gray-100 w-[92vw] sm:max-w-md">
    <AlertDialogHeader>
      <AlertDialogTitle className="text-xl font-bold text-red-400">
        Invalid Match!
      </AlertDialogTitle>

      <AlertDialogDescription className="text-gray-300 mt-3 text-sm">
        You can only play with players from the <b>same section</b>.
        <br />
        Cross-section matches are <b>not allowed</b>.
      </AlertDialogDescription>
    </AlertDialogHeader>

    <AlertDialogFooter className="mt-5">
      <AlertDialogAction
        onClick={() => setShowSectionAlert(false)}
        className="bg-red-600 hover:bg-red-700"
      >
        OK, Got It
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
  </motion.div>
);

};

export default MoveNumberInput;







// ============================ 03-12-2025 =======================
















// "use client"

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast } from "react-toastify";
// import { ArrowLeft, Check, X } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox";
// import { movePlayer } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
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
//   onClose = () => { },
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
// }) => {
//   const dispatch = useDispatch();

//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [isCancelled, setIsCancelled] = useState(false);
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [showError, setShowError] = useState(false);
//   const [resultType, setResultType] = useState("");
//   const [score, setScore] = useState("");

//   const user = useSelector((state) => state?.user?.user || {});

//   const ladder_id = user?.role === "admin" ? selectedPlayer?.ladder_id : user?.ladder_id;

//   const ladderDetails = useSelector(
//     (state) => state.player?.players?.[ladder_id]?.ladderDetails
//   ) || {};

//   const ladderType = ladderDetails?.type || "winlose";

//   const scoreOptions =
//     ladderType === "best3"
//       ? ["2-0", "2-1"]
//       : ladderType === "best5"
//         ? ["3-0", "3-1", "3-2"]
//         : [];

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
//   const user_id = user?.id;

//   const { loading } = useSelector((state) => state?.playerMoving || {});
//   const players =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];

//   const loserPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;

//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1200);
//     return () => clearTimeout(timer);
//   }, []);

//   const handleNumberClick = (num) => {
//     setSelectedNumber((prev) => prev + num);
//     setIsCancelled(false);
//   };

//   const handleBackspace = () => setSelectedNumber((prev) => prev.slice(0, -1));
//   const handleCancel = () => onClose();

//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing user ID, ladder ID, or current player ID.");
//       return;
//     }
//     if (!selectedNumber || isNaN(selectedNumber))
//       return toast.error("Please enter a valid rank.");

//     if (!resultType)
//       return toast.error("Please select whether you Beat or Lost to the player.");

//     if (resultType === "beat" && Number(currentRank) <= Number(selectedNumber))
//       return setShowError(true);

//     if (resultType === "lost" && Number(currentRank) <= Number(selectedNumber))
//       return setShowError(true);
 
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
//       <div className="w-full max-w-md p-6 border rounded-2xl bg-white shadow-lg space-y-6 animate-in fade-in-50">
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
//     <motion.div
//       layout
//       className="sm:px-8 sm:py-4 p-4 bg-gray-800 rounded-xl shadow-md max-w-md mx-auto"
//     >
//       <h3 className="mb-3 text-sm font-semibold text-center py-2 text-gray-100">
//         Enter the rank of the player you challenged
//       </h3>

//       {/* ✅ Beat / Lost Selection */}
//       <div className="mb-2">
//         <p className="text-sm font-medium text-white">Please Select First :</p>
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
//       </div>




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
//         className={`mb-4 text-center font-mono text-lg tracking-wide rounded-lg ${isCancelled && !selectedNumber ? "line-through text-gray-100" : ""
//           }`}
//       />

//       <div className="grid grid-cols-3 text-gray-800 gap-2 mb-4">
//         {numberButtons.map((num) => (
//           <Button
//             key={num}
//             variant="outline"
//             className="h-12 text-lg cursor-pointer"
//             onClick={() => handleNumberClick(num)}
//           >
//             {num}
//           </Button>
//         ))}
//       </div>

//       <div className="flex flex-col sm:flex-row gap-2">
//         <Button variant="outline" onClick={handleBackspace} className="flex-1 text-gray-800">
//           <ArrowLeft className="w-4 h-4 mr-2" /> Backspace
//         </Button>
//         <Button variant="destructive" onClick={handleCancel} className="flex-1">
//           <X className="w-4 h-4 mr-2" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           disabled={loading}
//           className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
//         >
//           {loading ? "Processing..." : <><Check className="w-4 h-4 mr-2" />Post</>}
//         </Button>
//       </div>

//       {/* ✅ Confirm Dialog */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Confirm Result 🎉</AlertDialogTitle>
//             <AlertDialogDescription>
//               {resultType === "beat" ? (
//                 <>
//                   Congratulations to{" "}
//                   <span className="font-semibold text-green-700">
//                     {selectedPlayer?.name || "You"}
//                   </span>{" "}
//                   who beat{" "}
//                   <span className="font-semibold text-purple-600">
//                     {loserPlayer?.name || "opponent"}
//                   </span>{" "}
//                   {score && (
//                     <>
//                       by <span className="font-semibold">{score}</span>{" "}
//                     </>
//                   )}

//                 </>
//               ) : (
//                 <>
//                   Congratulations to{" "}
//                   <span className="font-semibold text-green-700">
//                     {loserPlayer?.name || "opponent"}
//                   </span>{" "}
//                   who resisted the challenge of{" "}
//                   <span className="font-semibold text-purple-600">
//                     {selectedPlayer?.name || "You"}
//                   </span>{" "}
//                   {score && (
//                     <>
//                       by <span className="font-semibold">{score}</span>{" "}
//                     </>
//                   )}

//                 </>
//               )}
//             </AlertDialogDescription>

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

//       {/*  Error Dialog */}
//       <AlertDialog open={showError} onOpenChange={setShowError}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Not Allowed</AlertDialogTitle>
//             <AlertDialogDescription>
//               You cannot mark this result as{" "}
//               <b>{resultType === "beat" ? "Beat" : "Lost"}</b>. <br />
//               A lower-ranked player cannot claim result against a higher-ranked player.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogAction onClick={() => setShowError(false)}>
//               Okay
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;










// ==================================27-11-25-================================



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
// import PlayerBet from "../pages/players/PlayerBet";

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
//   try {
//     setLoading(true);

//     const groupSize = 7; // Group size for sectioning
//     // Convert ranks to 0-based for correct section comparison
//     const currentSection = Math.floor((currentRank - 1) / groupSize);
//     const targetSection = Math.floor((Number(selectedNumber) - 1) / groupSize);

//     console.log('currentSection:', currentSection, 'targetSection:', targetSection); // Debugging check

//     // Ensure both players are in the same section
//     if (currentSection !== targetSection) {
//       toast.error("You cannot challenge a player from another section.");
//       setShowConfirm(false);
//       setLoading(false);
//       return;
//     }

//     const payload = {
//       user_id,
//       ladder_id,
//       match_status: resultType,
//       move_from_user_id: currentId,
//       move_to_rank: Number(selectedNumber),
//       move_from_rank: currentRank,
//       bet_description: betDescription || "",
//     };

//     if (ladderType === "best3" || ladderType === "best5") {
//       payload.score = score;
//     }

//     if (ladderType === "best5") {
//       payload.type = "best5";
//     }

//     // ⭐ Best of 5 API
//     if (ladderType === "best5") {
//       await dispatch(movePlayerBestOf5(payload)).unwrap();
//     }
//     // ⭐ Best 3 + Win/Lose use normal API
//     else {
//       await dispatch(movePlayer(payload)).unwrap();
//     }

//     // ⭐ Refresh leaderboard + activity
//     await dispatch(fetchLeaderboard({ ladder_id }));
//     await dispatch(fetchUserActivity({ ladder_id }));

//     // Reset state after the move
//     setShowConfirm(false);
//     setSelectedNumber("");
//     setResultType("");
//     setBetDescription("")
//     setScore("");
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












// =============== =>>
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
// import PlayerBet from "../pages/players/PlayerBet";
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























// ========================== 01-12-2025 ================
//   "use client";
// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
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
// import PlayerBet from "../pages/players/PlayerBet";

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
  
//   // States
//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState("");
//   const [score, setScore] = useState("");
//   const [betDescription, setBetDescription] = useState("");
  
//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  
//   // Selectors
//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;
//   const players = useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];
//   const ladderDetails = useSelector((state) => state.player?.players?.[ladder_id]?.ladderDetails) || {};
//   const ladderType = ladderDetails?.type;

//   const typeof5 = useSelector((state)=> state.player.players[ladder_id].ladderDetails.type)
//   console.log("ladder type : ", typeof5)
//   const challengedPlayer = players.find((p) => p.rank === Number(selectedNumber)) || null;

  
//   // Loading skeleton
//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   // Event Handlers
//   const handleNumberClick = (num) => {
//     if (selectedNumber.length < 3) {
//       setSelectedNumber((prev) => prev + num);
//     }
//   };

//   const handleBackspace = () => setSelectedNumber((prev) => prev.slice(0, -1));
//   const handleCancel = () => onClose();

//   const resetForm = () => {
//     setSelectedNumber("");
//     setResultType("");
//     setScore("");
//     setBetDescription("");
//   };

//   // ✅ FIXED: Correct payload structure
//   const confirmMove = async () => {
//     console.log("🔥 Starting confirmMove...");
    
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information.");
//       setShowConfirm(false);
//       return;
//     }

//     try {
//       setLoading(true);
      
//       // ✅ PERFECT Payload for each API
//       let payload;
      
//       if (ladderType === "best5") {
//         // Best of 5 API payload (NO move_from_user_id)
//         payload = {
//           ladder_id,
//           match_status: resultType,
//           user_id,
//           move_to_rank: Number(selectedNumber),
//           score,
//           move_from_rank: currentRank,
//           bet: betDescription || "",
//         };
        
//         const result = await dispatch(movePlayerBestOf5(payload)).unwrap();
        
//       } else {
//         // Normal API payload (WITH move_from_user_id)
//         payload = {
//           user_id,
//           ladder_id,
//           match_status: resultType,
//           move_from_user_id: currentId,
//           move_to_rank: Number(selectedNumber),
//           move_from_rank: currentRank,
//           score,
//         };
        
        
//         await dispatch(movePlayer(payload)).unwrap();
//       }

//       // Refresh data
//       await Promise.all([
//         dispatch(fetchLeaderboard({ ladder_id })),
//         dispatch(fetchUserActivity({ ladder_id })),
//       ]);

//       toast.success("Result posted successfully! ");
      
//       setShowConfirm(false);
//       resetForm();
//       onClose();

//     } catch (err) {
//       console.error("Error Details:", err);
//       toast.error(err?.message || "Failed to submit result.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information.");
//       return;
//     }
//     if (!selectedNumber || isNaN(selectedNumber) || Number(selectedNumber) <= 0) {
//       toast.error("Please enter a valid rank number.");
//       return;
//     }
//     if (!resultType) {
//       toast.error("Please select 'Beat'.");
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
//     console.log("Validation passed, opening confirm dialog");
//     setShowConfirm(true);
//   };

//   // FIXED Score options
//   const scoreOptions = ladderType === "best3" 
//     ? ["2-0", "2-1"] 
//     : ladderType === "best5" 
//       ? ["3-0", "3-1", "3-2"] 
//       : [];

//   if (localLoading) {
//     return (
//       <div className="w-full max-w-lg mx-auto p-4 space-y-6">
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
//   <motion.div
//     layout
//     className="
//       w-full
//       max-w-[95vw] sm:max-w-xl md:max-w-2xl lg:max-w-3xl
//       mx-auto
//       p-3 sm:p-5 md:p-6
//       text-gray-100
//       bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800
//       rounded-xl
//       max-h-[65vh]
//       overflow-y-auto
//       scrollbar-thin
//       scrollbar-thumb-gray-600
//       scrollbar-track-transparent
//       h-[50vh]
//     "
//   >
//     <h3 className="mb-4 text-xl sm:text-2xl font-bold text-violet-200 text-center">
//       Record Match Result
//     </h3>

//     {/* Result Selection */}
//     <div className="mb-4 p-4 bg-gray-900/70 rounded-xl border border-gray-700 shadow-md">
//       <p className="text-sm font-medium mb-4 text-gray-300 text-center">
//         Select the Match Outcome
//       </p>

//       <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-center gap-4">
//         <div className="flex items-center gap-2">
//           <Checkbox
//             id="beat"
//             checked={resultType === "beat"}
//             onCheckedChange={(val) => setResultType(val ? "beat" : "")}
//             className="border-green-300 data-[state=checked]:bg-green-500"
//           />
//           <label htmlFor="beat" className="text-base font-medium cursor-pointer">
//             Beat
//           </label>
//         </div>


//            <div className="flex items-center gap-2">
//           <Checkbox
//             id="lost"
//             checked={resultType === "lost"}
//             onCheckedChange={(val) => setResultType(val ? "lost" : "")}
//             className="border-red-300 data-[state=checked]:bg-red-500"
//           />
//           <label htmlFor="lost" className="text-base font-medium cursor-pointer">
//             Lost
//           </label>
//         </div>

//         <PlayerBet betDescription={betDescription} setBetDescription={setBetDescription} />
//       </div>
//     </div>

//     {/* Score Selection */}
//     {(ladderType === "best3" || ladderType === "best5") && (
//       <div className="mb-4 p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-md">
//         <p className="text-sm font-medium mb-3 text-gray-300 text-center">
//           Select Final Score ({ladderType === "best3" ? "Best of 3" : "Best of 5"})
//         </p>

//         <div className="grid grid-cols-2 sm:flex justify-center gap-4">
//           {scoreOptions.map((s) => (
//             <div key={s} className="flex items-center gap-2">
//               <Checkbox
//                 id={s}
//                 checked={score === s}
//                 onCheckedChange={(val) => setScore(val ? s : "")}
//                 className="border-violet-500 data-[state=checked]:bg-violet-600"
//               />
//               <label htmlFor={s} className="text-base font-medium cursor-pointer">
//                 {s}
//               </label>
//             </div>
//           ))}
//         </div>
//       </div>
//     )}

//     {/* Rank Input + Numpad */}
//     <div className="flex flex-col md:flex-row gap-5 md:gap-8 items-center p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-xl">
//       {/* Input */}
//       <div className="w-full md:w-1/2 flex flex-col items-center md:items-start">
//         <p className="text-base font-medium mb-2 text-gray-300">
//           Enter Challenged Rank
//         </p>

//         <Input
//           value={selectedNumber}
//           readOnly
//           placeholder="---"
//           className="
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
//         />

//         {challengedPlayer && (
//           <p className="text-base text-gray-100 mt-1">
//             Player: <span className="font-semibold">{challengedPlayer.name}</span>
//           </p>
//         )}
//       </div>

//       {/* Numpad */}
//       <div className="w-full md:w-1/2 max-w-xs grid grid-cols-3 gap-3">
//         {numberButtons.map((num) => (
//           <motion.button
//             key={num}
//             onClick={() => handleNumberClick(num)}
//             style={{ touchAction: "manipulation" }}
//             whileTap={{ scale: 0.95 }}
//             className="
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
//           >
//             {num}
//           </motion.button>
//         ))}
//       </div>
//     </div>

//     {/* Action Buttons */}
//     <div className="flex flex-col sm:flex-row gap-3 mt-6">
//       <Button
//         variant="outline"
//         onClick={handleBackspace}
//         className="w-full sm:w-auto bg-gray-700 text-gray-300"
//       >
//         <ArrowLeft className="w-4 h-4 mr-1" /> Backspace
//       </Button>

//       <Button
//         variant="destructive"
//         onClick={handleCancel}
//         className="w-full sm:w-auto"
//       >
//         <X className="w-4 h-4 mr-1" /> Cancel
//       </Button>

//       <Button
//         onClick={handleEnter}
//         disabled={
//           !selectedNumber ||
//           !resultType ||
//           ((ladderType === "best3" || ladderType === "best5") && !score)
//         }
//         className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold"
//       >
//         <CheckCircle className="w-4 h-4 mr-1" /> Post Result
//       </Button>
//     </div>

//     {/* Confirm Dialog */}
//     <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//       <AlertDialogContent className="bg-gray-900 border-violet-500 text-gray-100 w-[92vw] sm:max-w-md">
//         <AlertDialogHeader>
//           <AlertDialogTitle className="text-xl font-bold text-violet-400 flex items-center gap-2">
//             <CheckCircle className="text-green-500 h-5 w-5" /> Confirm Result
//           </AlertDialogTitle>

//           <AlertDialogDescription className="text-gray-300 mt-3 text-sm">
//             You are confirming the result for rank <b>#{selectedNumber}</b>.
//           </AlertDialogDescription>
//         </AlertDialogHeader>

//         <AlertDialogFooter className="mt-5 flex flex-col sm:flex-row gap-3">
//           <AlertDialogCancel className="w-full text-gray-800 sm:w-auto">
//             Go Back
//           </AlertDialogCancel>

//           <AlertDialogAction
//             onClick={confirmMove}
//             className="w-full sm:w-auto bg-green-600 hover:bg-green-700"
//           >
//             Confirm & Post
//           </AlertDialogAction>
//         </AlertDialogFooter>
//       </AlertDialogContent>
//     </AlertDialog>
//   </motion.div>
// );

// };

// export default MoveNumberInput;






// ==================== 01-12-2025 ================= ==> 2 working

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
// import {
//   movePlayer,
//   movePlayerBestOf5,
// } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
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
// import PlayerBet from "../pages/players/PlayerBet";

// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
// }) => {
//   const dispatch = useDispatch();

//   /* ================= USER & LADDER ================= */
//   const user = useSelector((state) => state?.user?.user || {});
//   const ladder_id =
//     user?.role === "admin"
//       ? selectedPlayer?.ladder_id
//       : user?.ladder_id;

//   const players =
//     useSelector(
//       (state) => state.player?.players?.[ladder_id]?.data
//     ) || [];

//   const ladderDetails =
//     useSelector(
//       (state) =>
//         state.player?.players?.[ladder_id]?.ladderDetails
//     ) || {};

//   const ladderType = ladderDetails?.type || "winlose";
//   const user_id = user?.id;

//   /* ================= STATE ================= */
//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState("");
//   const [score, setScore] = useState("");
//   const [betDescription, setBetDescription] = useState("");

//   const challengedPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) ||
//     null;

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   /* ================= LOADING ================= */
//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   // ✅ REALTIME AUTO REFRESH
// useEffect(() => {
//   if (!ladder_id) return;

//   const interval = setInterval(() => {
//     dispatch(fetchLeaderboard({ ladder_id }));
//     dispatch(fetchUserActivity({ ladder_id }));
//   }, 5000);

//   return () => clearInterval(interval);
// }, [dispatch, ladder_id]);


// useEffect(() => {
//   const timer = setTimeout(() => setLocalLoading(false), 1000);
//   return () => clearTimeout(timer);
// }, []);


//   /* ================= SCORE OPTIONS FIXED ================= */
//   const scoreOptions =
//     ladderType === "best3"
//       ? ["2-0", "2-1"]
//       : ladderType === "best5"
//       ? ["3-0", "3-1", "3-2"]
//       : [];

//   /* ================= HANDLERS ================= */
//   const handleNumberClick = (num) => {
//     if (selectedNumber.length < 3) {
//       setSelectedNumber((prev) => prev + num);
//     }
//   };

//   const handleBackspace = () =>
//     setSelectedNumber((prev) => prev.slice(0, -1));

//   const resetForm = () => {
//     setSelectedNumber("");
//     setResultType("");
//     setScore("");
//     setBetDescription("");
//   };

//   /* ================= VALIDATION ================= */
//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information.");
//       return;
//     }

//     if (!selectedNumber || isNaN(selectedNumber)) {
//       toast.error("Enter valid rank.");
//       return;
//     }

//     if (!resultType) {
//       toast.error("Select Beat or Lost.");
//       return;
//     }

//     if (
//       (ladderType === "best3" || ladderType === "best5") &&
//       !score
//     ) {
//       toast.error("Please select the match score.");
//       return;
//     }

//     if (!challengedPlayer) {
//       toast.error("Player not found at this rank.");
//       return;
//     }

//     setShowConfirm(true);
//   };

//   /* ================= CONFIRM MOVE ================= */
//   const confirmMove = async () => {
//     try {
//       setLoading(true);

//       let payload;

//       if (ladderType === "best5") {
//         payload = {
//           ladder_id,
//           match_status: resultType,
//           user_id,
//           move_to_rank: Number(selectedNumber),
//           move_from_rank: currentRank,
//           score,
//           bet: betDescription || "",
//         };

//         await dispatch(movePlayerBestOf5(payload)).unwrap();
//       } else {
//         payload = {
//           user_id,
//           ladder_id,
//           match_status: resultType,
//           move_from_user_id: currentId,
//           move_to_rank: Number(selectedNumber),
//           move_from_rank: currentRank,
//           score,
//         };

//         await dispatch(movePlayer(payload)).unwrap();
//       }

//       await Promise.all([
//         dispatch(fetchLeaderboard({ ladder_id })),
//         dispatch(fetchUserActivity({ ladder_id })),
//       ]);

//       toast.success("Result posted successfully!");

//       resetForm();
//       setShowConfirm(false);
//       onClose();
//     } catch (err) {
//       toast.error(err?.message || "Failed to submit result.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= SKELETON ================= */
//   if (localLoading) {
//     return (
//       <div className="w-full max-w-lg mx-auto p-4 space-y-6">
//         <Skeleton className="h-6 w-3/4 bg-gray-700" />
//         <Skeleton className="h-10 w-full bg-gray-700" />
//       </div>
//     );
//   }

//   /* ================= UI ================= */
//   return (
//     <motion.div className="max-w-xl mx-auto p-5 bg-gray-900 rounded-xl text-white">
//       <h3 className="text-xl text-center mb-4">
//         Record Match Result
//       </h3>

//       {/* Beat / Lost */}
//       <div className="flex gap-5 mb-4 justify-center">
//         <Checkbox
//           checked={resultType === "beat"}
//           onCheckedChange={() => setResultType("beat")}
//         />{" "}
//         Beat
//         <Checkbox
//           checked={resultType === "lost"}
//           onCheckedChange={() => setResultType("lost")}
//         />{" "}
//         Lost
//         <PlayerBet
//           betDescription={betDescription}
//           setBetDescription={setBetDescription}
//         />
//       </div>

//       {/* Score */}
//       {(ladderType === "best3" ||
//         ladderType === "best5") && (
//         <div className="flex gap-4 justify-center mb-4">
//           {scoreOptions.map((s) => (
//             <div key={s}>
//               <Checkbox
//                 checked={score === s}
//                 onCheckedChange={() => setScore(s)}
//               />
//               {s}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Rank Input */}
//       <Input
//         value={selectedNumber}
//         readOnly
//         className="text-center text-3xl mb-3"
//       />

//       <div className="grid grid-cols-3 gap-2 mb-4">
//         {numberButtons.map((num) => (
//           <Button
//             key={num}
//             onClick={() => handleNumberClick(num)}
//           >
//             {num}
//           </Button>
//         ))}
//       </div>

//       <div className="flex gap-3">
//         <Button onClick={handleBackspace}>
//           <ArrowLeft /> Back
//         </Button>
//         <Button variant="destructive" onClick={onClose}>
//           <X /> Cancel
//         </Button>
//         <Button onClick={handleEnter}>
//           <CheckCircle /> Post
//         </Button>
//       </div>

//       {/* CONFIRM DIALOG */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>
//               Confirm Result
//             </AlertDialogTitle>
//             <AlertDialogDescription>
//               Rank #{selectedNumber} | Score: {score}
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//             <AlertDialogAction onClick={confirmMove}>
//               Confirm
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;






// ===============================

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
// import {
//   movePlayer,
//   movePlayerBestOf5,
// } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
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
// import PlayerBet from "../pages/players/PlayerBet";

// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
// }) => {
//   const dispatch = useDispatch();

//   /* ================= USER & LADDER ================= */
//   const user = useSelector((state) => state?.user?.user || {});
//   const ladder_id =
//     user?.role === "admin"
//       ? selectedPlayer?.ladder_id
//       : user?.ladder_id;

//   const players =
//     useSelector(
//       (state) => state.player?.players?.[ladder_id]?.data
//     ) || [];

//   const ladderDetails =
//     useSelector(
//       (state) =>
//         state.player?.players?.[ladder_id]?.ladderDetails
//     ) || {};

//   const ladderType = ladderDetails?.type || "winlose";
//   const user_id = user?.id;

//   /* ================= STATE ================= */
//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState("");
//   const [score, setScore] = useState("");
//   const [betDescription, setBetDescription] = useState("");

//   const challengedPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   /* ================= LOCAL LOADING ================= */
//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   /* ================= ✅ REALTIME AUTO REFRESH ================= */
//   useEffect(() => {
//     if (!ladder_id) return;

//     const interval = setInterval(() => {
//       dispatch(fetchLeaderboard({ ladder_id }));
//       dispatch(fetchUserActivity({ ladder_id }));
//     }, 5000); // 5 sec

//     return () => clearInterval(interval);
//   }, [dispatch, ladder_id]);

//   /* ================= SCORE OPTIONS ================= */
//   const scoreOptions =
//     ladderType === "best3"
//       ? ["2-0", "2-1"]
//       : ladderType === "best5"
//       ? ["3-0", "3-1", "3-2"]
//       : [];

//   /* ================= HANDLERS ================= */
//   const handleNumberClick = (num) => {
//     if (selectedNumber.length < 3) {
//       setSelectedNumber((prev) => prev + num);
//     }
//   };

//   const handleBackspace = () =>
//     setSelectedNumber((prev) => prev.slice(0, -1));

//   const resetForm = () => {
//     setSelectedNumber("");
//     setResultType("");
//     setScore("");
//     setBetDescription("");
//   };

//   /* ================= VALIDATION ================= */
//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId) {
//       toast.error("Missing required information.");
//       return;
//     }

//     if (!selectedNumber || isNaN(selectedNumber)) {
//       toast.error("Enter valid rank.");
//       return;
//     }

//     if (!resultType) {
//       toast.error("Select Beat or Lost.");
//       return;
//     }

//     if (
//       (ladderType === "best3" || ladderType === "best5") &&
//       !score
//     ) {
//       toast.error("Please select the match score.");
//       return;
//     }

//     if (!challengedPlayer) {
//       toast.error("Player not found at this rank.");
//       return;
//     }

//     setShowConfirm(true);
//   };

//   /* ================= CONFIRM MOVE ================= */
//   const confirmMove = async () => {
//     try {
//       setLoading(true);

//       let payload;

//       if (ladderType === "best5") {
//         payload = {
//           ladder_id,
//           match_status: resultType,
//           user_id,
//           move_to_rank: Number(selectedNumber),
//           move_from_rank: currentRank,
//           score,
//           bet: betDescription || "",
//         };

//         await dispatch(movePlayerBestOf5(payload)).unwrap();
//       } else {
//         payload = {
//           user_id,
//           ladder_id,
//           match_status: resultType,
//           move_from_user_id: currentId,
//           move_to_rank: Number(selectedNumber),
//           move_from_rank: currentRank,
//           score,
//         };

//         await dispatch(movePlayer(payload)).unwrap();
//       }

//       await Promise.all([
//         dispatch(fetchLeaderboard({ ladder_id })),
//         dispatch(fetchUserActivity({ ladder_id })),
//       ]);

//       /* ✅ DYNAMIC SUCCESS TOAST */
//       let successMessage = "";

//       if (ladderType === "winlose") {
//         successMessage =
//           resultType === "beat"
//             ? "You won the match successfully! 🏆"
//             : "Match recorded as Lost ✅";
//       } else {
//         successMessage = `Match Result Posted! Final Score: ${score} ✅`;
//       }

//       toast.success(successMessage, { autoClose: 2500 });

//       resetForm();
//       setShowConfirm(false);
//       onClose();
//     } catch (err) {
//       toast.error(err?.message || "Failed to submit result.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= SKELETON ================= */
//   if (localLoading) {
//     return (
//       <div className="w-full max-w-lg mx-auto p-4 space-y-6">
//         <Skeleton className="h-6 w-3/4 bg-gray-700" />
//         <Skeleton className="h-10 w-full bg-gray-700" />
//       </div>
//     );
//   }

//   /* ================= UI ================= */
//   return (
//     <motion.div className="max-w-xl mx-auto p-5 bg-gray-900 rounded-xl text-white">
//       <h3 className="text-xl text-center mb-4">
//         Record Match Result
//       </h3>

//       {/* Beat / Lost */}
//       <div className="flex gap-5 mb-4 justify-center">
//         <Checkbox
//           checked={resultType === "beat"}
//           onCheckedChange={() => setResultType("beat")}
//         /> Beat
//         <Checkbox
//           checked={resultType === "lost"}
//           onCheckedChange={() => setResultType("lost")}
//         /> Lost

//         <PlayerBet
//           betDescription={betDescription}
//           setBetDescription={setBetDescription}
//         />
//       </div>

//       {/* Score */}
//       {(ladderType === "best3" || ladderType === "best5") && (
//         <div className="flex gap-4 justify-center mb-4">
//           {scoreOptions.map((s) => (
//             <div key={s}>
//               <Checkbox
//                 checked={score === s}
//                 onCheckedChange={() => setScore(s)}
//               />
//               {s}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Rank Input */}
//       <Input
//         value={selectedNumber}
//         readOnly
//         className="text-center text-3xl mb-3"
//       />

//       <div className="grid grid-cols-3 gap-2 mb-4">
//         {numberButtons.map((num) => (
//           <Button key={num} onClick={() => handleNumberClick(num)}>
//             {num}
//           </Button>
//         ))}
//       </div>

//       <div className="flex gap-3">
//         <Button onClick={handleBackspace}>
//           <ArrowLeft /> Back
//         </Button>
//         <Button variant="destructive" onClick={onClose}>
//           <X /> Cancel
//         </Button>
//         <Button onClick={handleEnter}>
//           <CheckCircle /> Post
//         </Button>
//       </div>

//       {/* CONFIRM DIALOG */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Confirm Result</AlertDialogTitle>
//             <AlertDialogDescription>
//               Rank #{selectedNumber} | Score: {score}
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//             <AlertDialogAction onClick={confirmMove}>
//               Confirm
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;












// ============= ui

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
// import {
//   movePlayer,
//   movePlayerBestOf5,
// } from "@/redux/slices/playerMovingSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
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
// import PlayerBet from "../pages/players/PlayerBet";

// const MoveNumberInput = ({
//   onClose = () => {},
//   currentId = null,
//   currentRank = null,
//   setLoading,
//   selectedPlayer = {},
// }) => {
//   const dispatch = useDispatch();

//   const user = useSelector((state) => state?.user?.user || {});
//   const ladder_id =
//     user?.role === "admin"
//       ? selectedPlayer?.ladder_id
//       : user?.ladder_id;

//   const players =
//     useSelector(
//       (state) => state.player?.players?.[ladder_id]?.data
//     ) || [];

//   const ladderDetails =
//     useSelector(
//       (state) =>
//         state.player?.players?.[ladder_id]?.ladderDetails
//     ) || {};

//   const ladderType = ladderDetails?.type || "winlose";
//   const user_id = user?.id;

//   const [selectedNumber, setSelectedNumber] = useState("");
//   const [localLoading, setLocalLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [resultType, setResultType] = useState("");
//   const [score, setScore] = useState("");
//   const [betDescription, setBetDescription] = useState("");

//   const challengedPlayer =
//     players.find((p) => p.rank === Number(selectedNumber)) || null;

//   const numberButtons = [1,2,3,4,5,6,7,8,9,0];

//   useEffect(() => {
//     const timer = setTimeout(() => setLocalLoading(false), 800);
//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     if (!ladder_id) return;
//     const interval = setInterval(() => {
//       dispatch(fetchLeaderboard({ ladder_id }));
//       dispatch(fetchUserActivity({ ladder_id }));
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [dispatch, ladder_id]);

//   const scoreOptions =
//     ladderType === "best3"
//       ? ["2-0", "2-1"]
//       : ladderType === "best5"
//       ? ["3-0", "3-1", "3-2"]
//       : [];

//   const handleNumberClick = (num) => {
//     if (selectedNumber.length < 3) {
//       setSelectedNumber((prev) => prev + num);
//     }
//   };

//   const handleBackspace = () =>
//     setSelectedNumber((prev) => prev.slice(0, -1));

//   const resetForm = () => {
//     setSelectedNumber("");
//     setResultType("");
//     setScore("");
//     setBetDescription("");
//   };

//   const handleEnter = () => {
//     if (!user_id || !ladder_id || !currentId)
//       return toast.error("Missing required information.");

//     if (!selectedNumber || isNaN(selectedNumber))
//       return toast.error("Enter valid rank.");

//     if (!resultType)
//       return toast.error("Select Beat or Lost.");

//     if ((ladderType === "best3" || ladderType === "best5") && !score)
//       return toast.error("Select match score.");

//     if (!challengedPlayer)
//       return toast.error("Player not found at this rank.");

//     setShowConfirm(true);
//   };

//   const confirmMove = async () => {
//     try {
//       setLoading(true);

//       let payload;

//       if (ladderType === "best5") {
//         payload = {
//           ladder_id,
//           match_status: resultType,
//           user_id,
//           move_to_rank: Number(selectedNumber),
//           move_from_rank: currentRank,
//           score,
//           bet: betDescription || "",
//         };
//         await dispatch(movePlayerBestOf5(payload)).unwrap();
//       } else {
//         payload = {
//           user_id,
//           ladder_id,
//           match_status: resultType,
//           move_from_user_id: currentId,
//           move_to_rank: Number(selectedNumber),
//           move_from_rank: currentRank,
//           score,
//         };
//         await dispatch(movePlayer(payload)).unwrap();
//       }

//       await Promise.all([
//         dispatch(fetchLeaderboard({ ladder_id })),
//         dispatch(fetchUserActivity({ ladder_id })),
//       ]);

//       toast.success(
//         ladderType === "winlose"
//           ? resultType === "beat"
//             ? "Match Won Successfully 🏆"
//             : "Match Lost Recorded ✅"
//           : `Result Posted! Score ${score} ✅`,
//         { autoClose: 2600 }
//       );

//       resetForm();
//       setShowConfirm(false);
//       onClose();
//     } catch (err) {
//       toast.error(err?.message || "Failed to submit result.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (localLoading) {
//     return (
//       <div className="max-w-md mx-auto p-6">
//         <Skeleton className="h-10 w-full mb-3 bg-gray-800" />
//         <Skeleton className="h-10 w-full bg-gray-800" />
//       </div>
//     );
//   }

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="max-w-md mx-auto p-6 rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 shadow-2xl border border-gray-700 text-white"
//     >
//       <h2 className="text-2xl font-semibold text-center mb-5">
//         Match Result
//       </h2>

//       {/* Beat / Lost */}
//       <div className="flex justify-center gap-6 mb-4">
//         {["beat", "lost"].map((type) => (
//           <div
//             key={type}
//             onClick={() => setResultType(type)}
//             className={`px-5 py-2 rounded-full cursor-pointer transition ${
//               resultType === type
//                 ? "bg-green-500 text-black font-semibold"
//                 : "bg-gray-700 hover:bg-gray-600"
//             }`}
//           >
//             {type === "beat" ? "Beat" : "Lost"}
//           </div>
//         ))}
//       </div>

//       <PlayerBet
//         betDescription={betDescription}
//         setBetDescription={setBetDescription}
//       />

//       {/* Score */}
//       {(ladderType === "best3" || ladderType === "best5") && (
//         <div className="flex justify-center gap-3 my-4 flex-wrap">
//           {scoreOptions.map((s) => (
//             <div
//               key={s}
//               onClick={() => setScore(s)}
//               className={`px-4 py-1 rounded-full cursor-pointer border ${
//                 score === s
//                   ? "bg-blue-500 border-blue-500 text-black font-bold"
//                   : "border-gray-600 hover:bg-gray-700"
//               }`}
//             >
//               {s}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Rank Display */}
//       <Input
//         value={selectedNumber}
//         readOnly
//         className="text-center text-3xl mb-4 bg-black text-green-400 border border-gray-700"
//       />

//       {/* Number Pad */}
//       <div className="grid grid-cols-3 gap-3 mb-4">
//         {numberButtons.map((num) => (
//           <Button
//             key={num}
//             onClick={() => handleNumberClick(num)}
//             className="py-6 text-lg bg-gray-800 hover:bg-gray-700"
//           >
//             {num}
//           </Button>
//         ))}
//       </div>

//       {/* Actions */}
//       <div className="flex gap-3">
//         <Button
//           onClick={handleBackspace}
//           className="flex-1 bg-gray-700 hover:bg-gray-600"
//         >
//           <ArrowLeft />
//         </Button>
//         <Button
//           variant="destructive"
//           onClick={onClose}
//           className="flex-1"
//         >
//           <X />
//         </Button>
//         <Button
//           onClick={handleEnter}
//           className="flex-1 bg-green-500 hover:bg-green-600 text-black"
//         >
//           <CheckCircle />
//         </Button>
//       </div>

//       {/* Confirm Dialog */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Confirm Result</AlertDialogTitle>
//             <AlertDialogDescription>
//               Rank #{selectedNumber} | Score: {score}
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//             <AlertDialogAction onClick={confirmMove}>
//               Confirm
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;







// ========================== 02-12-2025 ======================== new update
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
import {
  movePlayer,
  movePlayerBestOf5,
} from "@/redux/slices/playerMovingSlice";
import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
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
import PlayerBet from "../pages/players/PlayerBet";

const MoveNumberInput = ({
  onClose = () => {},
  currentId = null,
  currentRank = null,
  setLoading,
  selectedPlayer = {},
}) => {
  const dispatch = useDispatch();

  const user = useSelector((state) => state?.user?.user || {});
  const ladder_id =
    user?.role === "admin"
      ? selectedPlayer?.ladder_id
      : user?.ladder_id;

  const players =
    useSelector(
      (state) => state.player?.players?.[ladder_id]?.data
    ) || [];

  const ladderDetails =
    useSelector(
      (state) =>
        state.player?.players?.[ladder_id]?.ladderDetails
    ) || {};

  const ladderType = ladderDetails?.type || "winlose";
  const user_id = user?.id;

  const [selectedNumber, setSelectedNumber] = useState("");
  const [localLoading, setLocalLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [resultType, setResultType] = useState("");
  const [score, setScore] = useState("");
  const [betDescription, setBetDescription] = useState("");

  // ✅ Challenged Player by Rank
  const challengedPlayer =
    players.find((p) => p.rank === Number(selectedNumber)) || null;

  const numberButtons = [1,2,3,4,5,6,7,8,9,0];

  useEffect(() => {
    const timer = setTimeout(() => setLocalLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ladder_id) return;
    const interval = setInterval(() => {
      dispatch(fetchLeaderboard({ ladder_id }));
      dispatch(fetchUserActivity({ ladder_id }));
    }, 5000);
    return () => clearInterval(interval);
  }, [dispatch, ladder_id]);

  const scoreOptions =
    ladderType === "best3"
      ? ["2-0", "2-1"]
      : ladderType === "best5"
      ? ["3-0", "3-1", "3-2"]
      : [];

  const handleNumberClick = (num) => {
    if (selectedNumber.length < 3) {
      setSelectedNumber((prev) => prev + num);
    }
  };

  const handleBackspace = () =>
    setSelectedNumber((prev) => prev.slice(0, -1));

  const resetForm = () => {
    setSelectedNumber("");
    setResultType("");
    setScore("");
    setBetDescription("");
  };

  const handleEnter = () => {
    if (!user_id || !ladder_id || !currentId)
      return toast.error("Missing required information.");

    if (!selectedNumber || isNaN(selectedNumber))
      return toast.error("Enter valid rank.");

    if (!resultType)
      return toast.error("Select Beat or Lost.");

    if ((ladderType === "best3" || ladderType === "best5") && !score)
      return toast.error("Select match score.");

    if (!challengedPlayer)
      return toast.error("Player not found at this rank.");

    setShowConfirm(true);
  };

  const confirmMove = async () => {
    try {
      setLoading(true);

      let payload;

      if (ladderType === "best5") {
        payload = {
          ladder_id,
          match_status: resultType,
          user_id,
          move_to_rank: Number(selectedNumber),
          move_from_rank: currentRank,
          score,
          bet: betDescription || "",
        };
        await dispatch(movePlayerBestOf5(payload)).unwrap();
      } else {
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

      await Promise.all([
        dispatch(fetchLeaderboard({ ladder_id })),
        dispatch(fetchUserActivity({ ladder_id })),
      ]);

      toast.success(
        ladderType === "winlose"
          ? resultType === "beat"
            ? "Match Won Successfully 🏆"
            : "Match Lost Recorded "
          : `Result Posted!`,
        { autoClose: 2600 }
      );

      resetForm();
      setShowConfirm(false);
      onClose();
    } catch (err) {
      toast.error(err?.message || "Failed to submit result.");
    } finally {
      setLoading(false);
    }
  };

  if (localLoading) {
    return (
      <div className="max-w-md mx-auto p-6">
        <Skeleton className="h-10 w-full mb-3 bg-gray-800" />
        <Skeleton className="h-10 w-full bg-gray-800" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto p-6 rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 shadow-2xl border border-gray-700 text-white"
    >
      <h2 className="text-2xl font-semibold text-center mb-5">
        Match Result
      </h2>

      {/* Beat / Lost */}
      <div className="flex justify-center gap-6 mb-4">
        {["beat", "lost"].map((type) => (
          <div
            key={type}
            onClick={() => setResultType(type)}
            className={`px-5 py-2 rounded-full cursor-pointer transition ${
              resultType === type
                ? "bg-green-500 text-black font-semibold"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {type === "beat" ? "Beat" : "Lost"}
          </div>
        ))}

        
      </div>

      <PlayerBet
        betDescription={betDescription}
        setBetDescription={setBetDescription}
      />

      {/* Score */}
      {(ladderType === "best3" || ladderType === "best5") && (
        <div className="flex justify-center gap-3 my-4 flex-wrap">
          {scoreOptions.map((s) => (
            <div
              key={s}
              onClick={() => setScore(s)}
              className={`px-4 py-1 rounded-full cursor-pointer border ${
                score === s
                  ? "bg-blue-500 border-blue-500 text-black font-bold"
                  : "border-gray-600 hover:bg-gray-700"
              }`}
            >
              {s}
            </div>
          ))}
        </div>
      )}

      {/* Rank Display */}
      <Input
        value={selectedNumber}
        readOnly
        className="text-center text-3xl mb-4 bg-black text-green-400 border border-gray-700"
      />

      {/* Number Pad */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {numberButtons.map((num) => (
          <Button
            key={num}
            onClick={() => handleNumberClick(num)}
            className="py-6 text-lg bg-gray-800 hover:bg-gray-700"
          >
            {num}
          </Button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          onClick={handleBackspace}
          className="flex-1 bg-gray-700 hover:bg-gray-600"
        >
          <ArrowLeft />Back
        </Button>
        <Button
          variant="destructive"
          onClick={onClose}
          className="flex-1"
        >
          <X />Cancel
        </Button>
        <Button
          onClick={handleEnter}
          className="flex-1 bg-green-500 hover:bg-green-600 text-black"
        >
          <CheckCircle />POST
        </Button>
      </div>

      {/* ✅ CONFIRM DIALOG (PLAYER NAME FIXED) */}
      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Result</AlertDialogTitle>
            <AlertDialogDescription>
              Player: {challengedPlayer?.name || "Unknown Player"}
              {score && ` | Score: ${score}`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmMove}>
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
};

export default MoveNumberInput;

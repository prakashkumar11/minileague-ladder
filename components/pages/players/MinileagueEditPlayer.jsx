// "use client";

// import { useState, useEffect, useCallback } from "react";
// import { motion } from "framer-motion";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
// import { useDispatch, useSelector } from "react-redux";
// import { clearMoveResult } from "@/redux/slices/playerMovingSlice";
// import { toast } from "react-toastify";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice"; // ✅ Add this import

// import { useSearchParams } from "next/navigation";
// import ChallengeNumberInput from "./ChallengeNumberInput";
// import MoveNumberInput from "./MoveNumberInput";
// import EditPlayerDetails from "./EditPlayerDetails";
// import PlayerImage from "./PlayerImage";
// import StatusPlayer from "./StatusPlayer";
// import PlayerStatsBox from "./PlayerStatsBox";
// import { ChevronDown } from "lucide-react";
// import MoveNumberMinileague from "./MovePlayerMinileague";

// export const MinileagueEditPlayer = ({
//   open = true,
//   onClose = () => {},
//   currentId = null,
//   setLoading = () => {},
//   sectionIndex = null, // ✅ NEW: Section prop from parent
// }) => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();

//   const playerId = currentId ? Number(currentId) : null;
//   const ladderType = useSelector((state) => state.ladder?.data?.type);
//   const user = useSelector((state) => state?.user?.user || {});
//   const playersStore = useSelector((state) => state.player?.players || {});
//   const { loading, error: moveError, result } = useSelector((state) => state?.playerMoving) || {};
//   const minileagueData = useSelector((state) => state.minileague?.data || []);

//   // ✅ FIXED: Universal Player Fetcher with SECTION SUPPORT
// const findPlayerWithSection = useCallback(() => {
//   // MiniLeague first priority
//   if (ladderType === "minileague" && Array.isArray(minileagueData)) {
//     for (let sectionIdx = 0; sectionIdx < minileagueData.length; sectionIdx++) {
//       const section = minileagueData[sectionIdx];
//       const users = section?.users_record || section?.users || [];
//       const player = users.find(p => Number(p.id) === Number(playerId));
//       if (player) {
//         return {
//           ...player,
//           id: Number(player.id),
//           rank: Number(player.rank),
//           ladder_id: Number(player.ladder_id || searchParams.get("ladder_id")),
//           sectionIndex: sectionIdx,
//         };
//       }
//     }
//   }

//   // ✅ FIXED: playersStore use karo (jo already selector mein define hai)
//   const allNormalPlayers = [];
//   Object.values(playersStore).forEach((group) => {  // ✅ playersStore use kiya
//     if (Array.isArray(group?.data)) allNormalPlayers.push(...group.data);
//     else if (Array.isArray(group)) allNormalPlayers.push(...group);
//   });

//   const normalPlayer = allNormalPlayers.find(p => Number(p.id) === Number(playerId));
//   if (normalPlayer) {
//     return {
//       ...normalPlayer,
//       id: Number(normalPlayer.id),
//       rank: Number(normalPlayer.rank),
//       ladder_id: Number(normalPlayer.ladder_id),
//       sectionIndex: sectionIndex || 0,
//     };
//   }

//   return null;
// }, [playerId, ladderType, minileagueData, sectionIndex, searchParams, playersStore]); // ✅ playersStore dependency add


//   const selectedPlayer = findPlayerWithSection();
//   const ladder_id = selectedPlayer ? Number(selectedPlayer.ladder_id) : Number(searchParams.get("ladder_id"));
//   const playerSectionIndex = selectedPlayer?.sectionIndex ?? sectionIndex ?? 0;

//   // ✅ KEEP ONLY YE SINGLE useEffect
// useEffect(() => {
//   if (result?.success_message) {
//     toast.success(result.success_message);
//     if (ladder_id) {
//       dispatch(fetchMiniLeague({ ladder_id })); // ✅ SINGLE refresh
//     }
//     dispatch(clearMoveResult());
//   }

//   if (moveError) {
//     toast.error(moveError);
//     dispatch(clearMoveResult());
//   }
// }, [result, moveError, dispatch, ladder_id]);


//   const [selectedTab, setSelectedTab] = useState("result");

//   const tabs = [
//     { value: "result", label: "Result" },
//     { value: "challenge", label: "Challenge" },
//     { value: "stats", label: "Stats" },
//     { value: "edit", label: "Edit" },
//     { value: "load", label: "Upload" },
//   ];


//   const sectionName =
//   ladderType === "minileague"
//     ? minileagueData[playerSectionIndex]?.section ||
//       `Section ${playerSectionIndex + 1}`
//     : null;

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="min-w-full md:min-w-[700px] lg:min-w-[900px] border border-gray-700 bg-gray-900 text-gray-100 rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogTitle className="text-2xl font-bold text-violet-400 border-b border-gray-800 p-4 sticky top-0 bg-gray-900 z-10">
//           {selectedPlayer ? (
//             <div className="flex flex-col gap-2">
//               <span>Player: {selectedPlayer.name}</span>
//               <div className="text-lg text-blue-400">
//                 {/* Rank: #{selectedPlayer.rank}  */}
//                 {ladderType === "minileague" && (
//                   <span className=" bg-blue-700/50 px-3 py-1 rounded-full text-sm">
//                      {/* {playerSectionIndex + 1} */}
//                      {sectionName}
//                   </span>
//                 )}
//               </div>
//             </div>
//           ) : (
//             "Edit Player"
//           )}
//         </DialogTitle>

//         <motion.div 
//           initial={{ opacity: 0, y: 30 }} 
//           animate={{ opacity: 1, y: 0 }} 
//           className="p-4"
//         >
//           <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">

//             {/* ✅ DESKTOP TABS */}
//             <div className="hidden sm:block">
//               <TabsList className="w-full bg-gray-800 rounded-lg">
//                 {tabs.map((tab) => (
//                   <TabsTrigger
//                     key={tab.value}
//                     value={tab.value}
//                     className="flex-1 px-4 py-2 text-sm text-gray-300 
//                       data-[state=active]:bg-violet-600 data-[state=active]:text-white"
//                   >
//                     {tab.label}
//                   </TabsTrigger>
//                 ))}
//               </TabsList>
//             </div>

//             {/* ✅ MOBILE DROPDOWN */}
//             <div className="sm:hidden mb-4">
//               <Select value={selectedTab} onValueChange={setSelectedTab}>
//                 <SelectTrigger className="w-full bg-gray-800 text-white">
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent className="bg-gray-800 text-white">
//                   {tabs.map((tab) => (
//                     <SelectItem key={tab.value} value={tab.value}>
//                       {tab.label}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* ✅ TAB CONTENT */}
//             <div className="mt-4 p-4 border border-gray-700 rounded-xl space-y-4">
//               <TabsContent value="result" className="mt-0">
//                 <MoveNumberMinileague
//                   onClose={onClose}
//                   currentId={playerId}
//                   currentRank={selectedPlayer?.rank}
//                   setLoading={setLoading}
//                   selectedPlayer={selectedPlayer}
//                   userId={user?.id}
//                   ladderId={ladder_id}
//                   currentSectionIndex={playerSectionIndex} //  PASS SECTION
//                 />
//               </TabsContent>

//               <TabsContent value="challenge" className="mt-0">
//                 <ChallengeNumberInput
//                   selectedPlayer={selectedPlayer}
//                   userId={user?.id}
//                   ladderId={ladder_id}
//                   ladderType={ladderType}
//                 />
//               </TabsContent>

//               <TabsContent value="edit" className="mt-0">
//                 <EditPlayerDetails 
//                   userId={playerId} 
//                   onClose={onClose} 
//                   ladderId={ladder_id}
//                 />
//               </TabsContent>

//               <TabsContent value="load" className="mt-0">
//                 <PlayerImage 
//                   userId={playerId} 
//                   onClose={onClose} 
//                   ladderId={ladder_id}
//                 />
//               </TabsContent>

//               <TabsContent value="stats" className="mt-0">
//                 <PlayerStatsBox 
//                   userId={playerId} 
//                   ladderId={ladder_id} 
//                 />
//               </TabsContent>
//             </div>
//           </Tabs>
//         </motion.div>
//       </DialogContent>
//     </Dialog>
//   );
// };
















// ======================================== minileague edit player ======================

"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { useDispatch, useSelector } from "react-redux";
import { clearMoveResult } from "@/redux/slices/playerMovingSlice";
import { toast } from "react-toastify";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
import { useSearchParams } from "next/navigation";
import ChallengeNumberInput from "./ChallengeNumberInput";
import MoveNumberInput from "./MoveNumberInput";
import EditPlayerDetails from "./EditPlayerDetails";
import PlayerImage from "./PlayerImage";
import StatusPlayer from "./StatusPlayer";
import PlayerStatsBox from "./PlayerStatsBox";
import { ChevronDown } from "lucide-react";
import MoveNumberMinileague from "./MovePlayerMinileague";

export const MinileagueEditPlayer = ({
  open = true,
  onClose = () => {},
  currentId = null,
  setLoading = () => {},
  sectionIndex = null, // ✅ from parent
}) => {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();

  const playerId = currentId ? Number(currentId) : null;
  const ladderType = useSelector((state) => state.ladder?.data?.type);
  const user = useSelector((state) => state?.user?.user || {});
  const playersStore = useSelector((state) => state.player?.players || {});
  const {
    loading,
    error: moveError,
    result,
  } = useSelector((state) => state?.playerMoving) || {};
  const minileagueData =
    useSelector((state) => state.minileague?.data || []);

  // ✅ Player finder with section support
  const findPlayerWithSection = useCallback(() => {
    if (!playerId) return null;

    // 1) MiniLeague + given sectionIndex -> search only that section
    if (
      ladderType === "minileague" &&
      Array.isArray(minileagueData) &&
      typeof sectionIndex === "number" &&
      minileagueData[sectionIndex]
    ) {
      const section = minileagueData[sectionIndex];
      const users = section?.users_record || section?.users || [];
      const player = users.find(
        (p) => Number(p.id) === Number(playerId)
      );
      if (player) {
        return {
          ...player,
          id: Number(player.id),
          rank: Number(player.rank),
          ladder_id: Number(
            player.ladder_id || searchParams.get("ladder_id")
          ),
          sectionIndex,
        };
      }
    }

    // 2) Fallback: search all sections
    if (ladderType === "minileague" && Array.isArray(minileagueData)) {
      for (
        let sectionIdx = 0;
        sectionIdx < minileagueData.length;
        sectionIdx++
      ) {
        const section = minileagueData[sectionIdx];
        const users = section?.users_record || section?.users || [];
        const player = users.find(
          (p) => Number(p.id) === Number(playerId)
        );
        if (player) {
          return {
            ...player,
            id: Number(player.id),
            rank: Number(player.rank),
            ladder_id: Number(
              player.ladder_id || searchParams.get("ladder_id")
            ),
            sectionIndex: sectionIdx,
          };
        }
      }
    }

    // 3) Normal ladder players
    const allNormalPlayers = [];
    Object.values(playersStore).forEach((group) => {
      if (Array.isArray(group?.data)) allNormalPlayers.push(...group.data);
      else if (Array.isArray(group)) allNormalPlayers.push(...group);
    });

    const normalPlayer = allNormalPlayers.find(
      (p) => Number(p.id) === Number(playerId)
    );
    if (normalPlayer) {
      return {
        ...normalPlayer,
        id: Number(normalPlayer.id),
        rank: Number(normalPlayer.rank),
        ladder_id: Number(normalPlayer.ladder_id),
        sectionIndex: sectionIndex || 0,
      };
    }

    return null;
  }, [
    playerId,
    ladderType,
    minileagueData,
    sectionIndex,
    searchParams,
    playersStore,
  ]);

  const selectedPlayer = findPlayerWithSection();
  const ladder_id = selectedPlayer
    ? Number(selectedPlayer.ladder_id)
    : Number(searchParams.get("ladder_id"));
  const playerSectionIndex =
    selectedPlayer?.sectionIndex ?? sectionIndex ?? 0;

  // ✅ single effect for move result
  useEffect(() => {
    if (result?.success_message) {
      toast.success(result.success_message);
      if (ladder_id) {
        dispatch(fetchMiniLeague({ ladder_id }));
      }
      dispatch(clearMoveResult());
    }

    if (moveError) {
      toast.error(moveError);
      dispatch(clearMoveResult());
    }
  }, [result, moveError, dispatch, ladder_id]);

  const [selectedTab, setSelectedTab] = useState("select");

  const tabs = [
    {value: "select", label: "Select :"},
    { value: "result", label: "Result" },
    { value: "challenge", label: "Challenge" },
    { value: "stats", label: "Stats" },
    { value: "edit", label: "Edit" },
    { value: "load", label: "Upload" },
  ];

  const sectionName =
    ladderType === "minileague"
      ? minileagueData[playerSectionIndex]?.section ||
        `Section ${playerSectionIndex + 1}`
      : null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="min-w-full md:min-w-[700px] lg:min-w-[900px] border border-gray-700 bg-gray-900 text-gray-100 rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogTitle className="text-2xl font-bold text-violet-400 border-b border-gray-800 p-4 sticky top-0 bg-gray-900 z-10">
          {selectedPlayer ? (
            <div className="flex flex-col gap-2">
              <span>Player: {selectedPlayer.name}</span>
              <div className="text-lg text-blue-400">
                {ladderType === "minileague" && (
                  <span className=" bg-blue-700/50 px-3 py-1 rounded-full text-sm">
                    {sectionName}
                  </span>
                )}
              </div>
            </div>
          ) : (
            "Edit Player"
          )}
        </DialogTitle>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4"
        >
          <Tabs
            value={selectedTab}
            onValueChange={setSelectedTab}
            className="w-full"
          >
            {/* DESKTOP TABS */}
            <div className="hidden sm:block">
              <TabsList className="w-full bg-gray-800 rounded-lg">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="flex-1 px-4 py-2 text-sm text-gray-300 
                      data-[state=active]:bg-violet-600 data-[state=active]:text-white"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* MOBILE DROPDOWN */}
            <div className="sm:hidden mb-4">
              <Select value={selectedTab} onValueChange={setSelectedTab}>
                <SelectTrigger className="w-full bg-gray-800 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 text-white">
                  {tabs.map((tab) => (
                    <SelectItem key={tab.value} value={tab.value}>
                      {tab.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* TAB CONTENT */}
            <div className="mt-4 p-4 border border-gray-700 rounded-xl space-y-4">
              <TabsContent value="result" className="mt-0">
                <MoveNumberMinileague
                  onClose={onClose}
                  currentId={playerId}
                  currentRank={selectedPlayer?.rank}
                  setLoading={setLoading}
                  selectedPlayer={selectedPlayer}
                  userId={user?.id}
                  ladderId={ladder_id}
                  currentSectionIndex={playerSectionIndex} // ✅ section to move logic
                />
              </TabsContent>

              <TabsContent value="challenge" className="mt-0">
                <ChallengeNumberInput
                  selectedPlayer={selectedPlayer}
                  userId={user?.id}
                  ladderId={ladder_id}
                  ladderType={ladderType}
                />
              </TabsContent>

              <TabsContent value="edit" className="mt-0">
                <EditPlayerDetails
                  userId={playerId}
                  onClose={onClose}
                  ladderId={ladder_id}
                />
              </TabsContent>

              <TabsContent value="load" className="mt-0">
                <PlayerImage
                  userId={playerId}
                  onClose={onClose}
                  ladderId={ladder_id}
                />
              </TabsContent>

              <TabsContent value="stats" className="mt-0">
                <PlayerStatsBox userId={playerId} ladderId={ladder_id} />
              </TabsContent>
            </div>
          </Tabs>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

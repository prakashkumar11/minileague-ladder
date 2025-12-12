
// // ====================== 06-12-2025

// "use client";
// import React from "react";
// import { useSelector } from "react-redux";

// /* ========== IMPORT TWO SEPARATE COMPONENTS ========== */
// import MinileaguePlayers from "./MinileaguePlayers";
// import Best5Players from "./Best5Players";
// import { useSearchParams } from "next/navigation";

// const PlayersLists1 = () => {

//   const searchParams = useSearchParams();
//   const ladderId = searchParams.get("ladder_id");

//   const ladderType = useSelector(
//     (state) => state.player?.players?.[ladderId]?.ladderDetails?.type
//   );
  


//   /* ========== RENDER ACCORDING TO TYPE ========== */
//   if (ladderType === "minileague") {
//     return <MinileaguePlayers />;
//   }

//   if (ladderType === "best5") {
//     return <Best5Players />;
//   }

//   return (
//     <div className="text-center text-white py-20 text-xl">
//       Invalid ladder type / No data found.
//     </div>
//   );
// };

// export default PlayersLists1;















// =============================== new laddertype here =====================

"use client";
import React from "react";
import { useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";

/* ========== IMPORT TWO SEPARATE COMPONENTS ========== */
import MinileaguePlayers from "./MinileaguePlayers";
import Best5Players from "./Best5Players";

const PlayersLists1 = () => {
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

  console.log("ladderType : ", ladderType)

  /* ========== RENDER ACCORDING TO TYPE ========== */
  if (ladderType === "minileague") {
    return <MinileaguePlayers ladderId={ladderId} />;
  }

  if (ladderType === "best5") {
    return <Best5Players ladderId={ladderId} />;
  }

  return (
    <div className="text-center text-white py-20 text-xl">
      Invalid ladder type / No data found.
    </div>
  );
};

export default PlayersLists1;

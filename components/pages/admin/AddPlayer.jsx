
// ====================== 06-12-2025

"use client";
import React from "react";
import { useSelector } from "react-redux";

/* ========== IMPORT TWO SEPARATE COMPONENTS ========== */

import { useSearchParams } from "next/navigation";
import MinileagueAddPlayer from "./MinileagueAddPlayer";
import BestAddPlayer from "./BestAddPlayer";

const AddPlayer = () => {

  const searchParams = useSearchParams();
  const ladderId = searchParams.get("ladder_id");

  // const ladderType = useSelector(
  //   (state) => state.player?.players?.[ladderId]?.ladderDetails?.type
  // );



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
    return <MinileagueAddPlayer />;
  }

  if (ladderType === "best5") {
    return <BestAddPlayer />;
  }

  return (
    <div className="text-center text-white py-20 text-xl">
      Invalid ladder type / No data found.
    </div>
  );
};

export default AddPlayer;


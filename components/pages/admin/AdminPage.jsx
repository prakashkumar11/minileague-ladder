
"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import { createLadder, clearCreateLadderState } from "@/redux/slices/ladderSlice";
import { uploadCSV } from "@/redux/slices/leaderboardSlice";
import { setLadderId } from "@/redux/slices/userSlice";
import { fetchLadders } from "@/redux/slices/fetchLadderSlice";

// ⭐ MiniLeague Imports
import { importMiniLeague } from "@/redux/slices/minileagueSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Link from "next/link";
import { Layers, Users, UploadCloud, ListChecks, Play } from "lucide-react";

import UserDetails from "@/components/shared/UserDetails";
import LadderList from "./LadderList";
import LadderInfo from "./LadderInfo";

import { motion } from "framer-motion";

export default function AdminPage() {
  const [ladderName, setLadderName] = useState("");
  const [csvFile, setCsvFile] = useState(null);
  const [ladderType, setLadderType] = useState("winlose");

  const dispatch = useDispatch();
  const router = useRouter();

  const user = useSelector((state) => state.user?.user);
  const loading = useSelector((state) => state.createLadder?.loading);

  const handleFileChange = (e) => {
    if (e.target.files?.[0]) setCsvFile(e.target.files[0]);
  };

  const handleCreateLadder = async () => {
    if (!user?.id || !ladderName.trim() || !csvFile) {
      toast.warn("Please enter ladder name, upload CSV, and ensure login.");
      return;
    }

    try {
      // 1️⃣ Create Ladder
      const ladderResult = await dispatch(
        createLadder({
          user_id: user.id,
          name: ladderName.trim(),
          type: ladderType, // MiniLeague bhi yaha jayega
        })
      ).unwrap();

      dispatch(clearCreateLadderState());
      toast.success("Ladder created successfully");

      const createdLadderId =
        ladderResult?.data?.ladder_id || ladderResult?.data?.id;

      dispatch(setLadderId(createdLadderId));

      // 2️⃣ Update create ladder state (optional)
      dispatch(
        createLadder.fulfilled({
          data: {
            ladder_id: createdLadderId,
            name: ladderName,
            type: ladderType,
          },
        })
      );

      // 3️⃣ CSV IMPORT — TYPE BASED
      if (ladderType === "minileague") {
        // ✅ MiniLeague CSV Import
        await dispatch(
          importMiniLeague({
            file: csvFile,
            ladder_id: createdLadderId,
            name: ladderName,
            type: ladderType,
          })
        ).unwrap();

        toast.success("MiniLeague users imported!");
      } else {
        // ✅ Normal CSV Upload
        await dispatch(
          uploadCSV({
            file: csvFile,
            ladder_id: createdLadderId,
            type: ladderType, // type pass here
          })
        ).unwrap();

        toast.success("Users imported successfully!");
      }

      // 4️⃣ Fetch updated ladder list
      dispatch(fetchLadders(user.id));

      // 5️⃣ Reset form
      setLadderName("");
      setCsvFile(null);
      setLadderType("winlose");

      // 6️⃣ Redirect to player list
      setTimeout(() => {
        router.push(`/player-list?ladder_id=${createdLadderId}`);
      }, 900);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-[#05070f] via-[#0c1224] to-black text-white">
      <ToastContainer position="top-right" autoClose={2500} hideProgressBar theme="dark" />

      {/* HEADER MOBILE */}
      <div className="sticky top-0 z-20 sm:hidden flex justify-between px-4 py-3 bg-black/70 backdrop-blur-xl border-b border-white/10">
        <div>
          <h1 className="text-lg font-bold text-cyan-300">Admin Centre</h1>
          <p className="text-xs text-white/50">Manage your ladders</p>
        </div>
        <UserDetails />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 pb-36 sm:pb-8">
        
        {/* DESKTOP HEADER */}
        <div className="hidden sm:flex justify-between items-center mb-6">
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-300 to-fuchsia-300 text-transparent bg-clip-text">
            Your Admin Centre
          </h1>
          <UserDetails />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* LEFT SIDE */}
          <div className="lg:col-span-3 space-y-6">
            {/* LADDER TYPES */}
            <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-5">
              <h3 className="text-lg font-semibold text-fuchsia-300 flex items-center gap-2 mb-3">
                <Layers className="h-5 w-5" /> Ladder Types
              </h3>
              <LadderInfo />

              {/* DEMO SECTION */}
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                  Demo Ladders
                </h3>

                <div className="grid gap-2">
                  <Link href="/demo-login?autoLogin=true&demoType=winlose" className="flex justify-between border border-cyan-400/20 rounded-xl px-4 py-2 text-sm">Win / Lose <Play className="w-4 h-4" /></Link>
                  <Link href="/demo-login?autoLogin=true&demoType=best3" className="flex justify-between border border-cyan-400/20 rounded-xl px-4 py-2 text-sm">Best of 3 <Play className="w-4 h-4" /></Link>
                  <Link href="/demo-login?autoLogin=true&demoType=best5" className="flex justify-between border border-cyan-400/20 rounded-xl px-4 py-2 text-sm">Best of 5 <Play className="w-4 h-4" /></Link>
                </div>

                <p className="text-[11px] bg-yellow-500/10 border border-yellow-400/20 px-3 py-2 rounded-lg text-yellow-300">
                  Only <b>Joe Bloggs</b> is usable in demo mode.
                </p>
              </motion.div>
            </div>

            {/* LADDER LIST */}
            <div className="rounded-2xl bg-black/20 border border-white/10 p-5">
              <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2 mb-3">
                <ListChecks className="h-5 w-5" /> Your Ladders
              </h3>
              <div className="max-h-[320px] overflow-y-auto">
                <LadderList userId={user?.id} />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE CREATE PANEL */}
          <div className="lg:col-span-2 bg-white/5 border border-white/10 backdrop-blur-xl p-4 sm:p-6 rounded-3xl">
            <h3 className="text-lg font-bold text-fuchsia-300 flex items-center gap-2 mb-4">
              <Users className="h-5 w-5" /> Create Ladder
            </h3>

            <div className="space-y-4">
              {/* LADDER NAME */}
              <div>
                <Label className="text-xs text-white/60">Ladder Name</Label>
                <Input
                  value={ladderName}
                  onChange={(e) => setLadderName(e.target.value)}
                  className="mt-1 h-11 rounded-xl bg-white/10 border-white/10 text-white"
                  placeholder="Enter ladder name"
                />
              </div>

              {/* TYPE SELECT */}
              <div>
                <Label className="text-xs text-white/60">Ladder Type</Label>
                <select
                  value={ladderType}
                  onChange={(e) => setLadderType(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl bg-white/10 border border-white/10 px-3 text-white"
                >
                  <option className="bg-black" value="winlose">Win / Lose</option>
                  <option className="bg-black" value="best3">Best of 3</option>
                  <option className="bg-black" value="best5">Best of 5</option>
                  <option className="bg-black" value="minileague">MiniLeague</option>
                </select>
              </div>

              {/* CSV UPLOAD */}
              <div>
                <Label className="text-xs text-white/60">Players CSV</Label>
                <label className="group flex flex-col items-center justify-center h-32 rounded-2xl border border-dashed border-white/20 bg-white/5 hover:bg-white/10 transition cursor-pointer relative">
                  <div className="pointer-events-none flex flex-col items-center gap-2">
                    <UploadCloud className="w-6 h-6 text-cyan-300" />
                    <p className="text-xs text-white/70">Click or drag CSV</p>
                  </div>

                  <Input
                    type="file"
                    accept=".csv"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </label>

                {csvFile && (
                  <div className="flex justify-between mt-2 bg-black/30 border border-white/10 px-3 py-2 rounded-xl">
                    <span className="text-[11px] text-cyan-300 truncate">
                      {csvFile.name}
                    </span>
                    <span className="text-[10px] text-green-400 font-semibold">Ready</span>
                  </div>
                )}
              </div>

              {/* BUTTON */}
              <Button
                onClick={handleCreateLadder}
                disabled={!ladderName || !csvFile || loading}
                className="w-full h-12 rounded-2xl text-base font-bold bg-gray-800 border-t border-b border-cyan-500 shadow-xl active:scale-95"
              >
                {loading ? "Creating..." : "Create Ladder"}
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

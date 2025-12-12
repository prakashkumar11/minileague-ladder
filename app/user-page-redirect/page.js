

// "use client";

// import { ToastContainer } from "react-toastify";
// import { useSelector } from "react-redux";
// import { useState } from "react";

// // import ActivityLog from "@/components/pages/players/ActivityList";
// import UserRules from "@/components/pages/players/UserRules";
// import UserHeading from "@/components/pages/users/UserHeading";
// import UserDetails from "@/components/shared/UserDetails";
// import ContactAdmin from "@/components/shared/ContactAdmin";
// import PlayersList from "@/components/pages/users/PlayersList";
// import Info from "@/components/shared/Info";
// import InfoBar from "@/components/pages/users/InfoBar";
// import { Button } from "@/components/ui/button";
// // import InfoNotesUser from "@/components/pages/users/InfoNotesUser";
// import ActivityLogUser from "@/components/shared/ActivityLogUser";

// function UserPageRedirectRouter() {
//   const ladderId = useSelector((state) => state.user?.user?.ladder_id);
//   const [isLadderView, setIsLadderView] = useState(true);


//   const user = useSelector((state) => state.user?.user);
//   // ✅ check email
//   const isJoeBloggs = user?.user_id?.toLowerCase() === "joebloggs@gmail.com";

//   return (
//     <div className="flex flex-col bg-gray-800 min-h-screen">
//       {/* 🔹 Sticky Header */}
//       <header className="sticky top-0 z-50 backdrop-blur-md ">
//         <div className="px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
//           {/* Left → UserHeading */}
//           <div className="w-full md:w-auto">
//             <UserHeading />
//           </div>

//           {/* Middle → Info + Toggle */}
//           <div className="flex items-center gap-3 w-full md:w-auto justify-center">
  
//             {/* <Info /> */}

//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setIsLadderView(!isLadderView)}
//               className="py-6 px-3 text-white bg-red-500 hover:bg-red-600 hover:text-white border-none"
//             >
//               Ladder View: <br /> {isLadderView ? "ON" : "OFF"}
//             </Button>

//             {/* Right → UserDetails */}
//             <div className="md:w-auto flex justify-end">
//               <UserDetails />
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* InfoBar */}
//       <div className="px-4 py-2">
//         <InfoBar />
//       </div>

//       {/* 🔹 Main Content */}
//       <main className="flex gap-4 items-start mx-2 sm:mx-2">
//         {/* ✅ Players List */}
//         <div className="flex-1 w-full">
//           {/* Desktop/Laptop → always show */}
//           <div className="hidden lg:block">
//             {ladderId ? (
//               <PlayersList ladderId={ladderId} />
//             ) : (
//               <p className="text-red-600 font-medium">
//                 No Ladder ID found. Please contact admin.
//               </p>
//             )}
//           </div>

//           {/* Mobile/Tablet → only if LadderView ON */}
//           {isLadderView && (
//             <div className="block lg:hidden">
//               {ladderId ? (
//                 <PlayersList ladderId={ladderId} />
//               ) : (
//                 <p className="text-red-600 font-medium">
//                   No Ladder ID found. Please contact admin.
//                 </p>
//               )}
//             </div>
//           )}
//         </div>

//         {/* ✅ Sidebar */}
//         {!isLadderView && (
//           <>
//             {/* Laptop/Desktop Sidebar → right side */}
//             <aside className="hidden lg:flex flex-col w-full max-w-[380px] xl:max-w-[550px] gap-6">
//               <ContactAdmin />
//               <UserRules />
//               <ActivityLogUser />
//             </aside>

//             {/* Mobile/Tablet Sidebar → below PlayersList */}
//             <aside className="flex flex-col gap-6 lg:hidden mt-4">
//               <ContactAdmin />
//               <UserRules />
//               <ActivityLogUser />
//             </aside>
//           </>
//         )}
//       </main>

//       <ToastContainer />
//     </div>
//   );
// }

// export default UserPageRedirectRouter;











// ============================ both ke liye 

// "use client";

// import { ToastContainer } from "react-toastify";
// import { useSelector } from "react-redux";
// import { useState } from "react";

// import UserRules from "@/components/pages/players/UserRules";
// import UserHeading from "@/components/pages/users/UserHeading";
// import UserDetails from "@/components/shared/UserDetails";
// import ContactAdmin from "@/components/shared/ContactAdmin";
// import PlayersList from "@/components/pages/users/PlayersList";        // ✅ Top component (best5/winlose)
// import MinileaguePlayers from "@/components/pages/users/MinileaguePlayers";  // ✅ Bottom component (minileague)
// import InfoBar from "@/components/pages/users/InfoBar";
// import { Button } from "@/components/ui/button";
// import ActivityLogUser from "@/components/shared/ActivityLogUser";

// function UserPageRedirectRouter() {
//   const ladderId = useSelector((state) => state.user?.user?.ladder_id);
//   const ladderDetails = useSelector((state) => state.player?.players?.[ladderId]?.ladderDetails || {});
//   const [isLadderView, setIsLadderView] = useState(true);

//   const user = useSelector((state) => state.user?.user);
//   const ladderType = ladderDetails?.type // ✅ Get ladder type
//   const isJoeBloggs = user?.user_id?.toLowerCase() === "joebloggs@gmail.com";

//   // ✅ Conditional component based on ladder type
//   const getPlayersComponent = () => {
//     if (ladderType === "minileague") {
//       return <MinileaguePlayers ladderId={ladderId} />;
//     }
//     return <PlayersList ladderId={ladderId} />;
//   };

//   return (
//     <div className="flex flex-col bg-gray-800 min-h-screen">
//       {/* 🔹 Sticky Header */}
//       <header className="sticky top-0 z-50 backdrop-blur-md ">
//         <div className="px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
//           {/* Left → UserHeading */}
//           <div className="w-full md:w-auto">
//             <UserHeading />
//           </div>

//           {/* Middle → Info + Toggle */}
//           <div className="flex items-center gap-3 w-full md:w-auto justify-center">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setIsLadderView(!isLadderView)}
//               className="py-6 px-3 text-white bg-red-500 hover:bg-red-600 hover:text-white border-none"
//             >
//               Ladder View: <br /> {isLadderView ? "ON" : "OFF"}
//             </Button>

//             {/* Right → UserDetails */}
//             <div className="md:w-auto flex justify-end">
//               <UserDetails />
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* InfoBar */}
//       <div className="px-4 py-2">
//         <InfoBar />
//       </div>

//       {/* 🔹 Main Content */}
//       <main className="flex gap-4 items-start mx-2 sm:mx-2">
//         {/* ✅ Players List - Conditional Rendering */}
//         <div className="flex-1 w-full">
//           {/* Desktop/Laptop → always show */}
//           <div className="hidden lg:block">
//             {ladderId ? (
//               getPlayersComponent()  // ✅ Renders correct component based on ladderType
//             ) : (
//               <p className="text-red-600 font-medium">
//                 No Ladder ID found. Please contact admin.
//               </p>
//             )}
//           </div>

//           {/* Mobile/Tablet → only if LadderView ON */}
//           {isLadderView && (
//             <div className="block lg:hidden">
//               {ladderId ? (
//                 getPlayersComponent()  // ✅ Same logic for mobile
//               ) : (
//                 <p className="text-red-600 font-medium">
//                   No Ladder ID found. Please contact admin.
//                 </p>
//               )}
//             </div>
//           )}
//         </div>

//         {/* ✅ Sidebar */}
//         {!isLadderView && (
//           <>
//             {/* Laptop/Desktop Sidebar → right side */}
//             <aside className="hidden lg:flex flex-col w-full max-w-[380px] xl:max-w-[550px] gap-6">
//               <ContactAdmin />
//               <UserRules />
//               <ActivityLogUser />
//             </aside>

//             {/* Mobile/Tablet Sidebar → below PlayersList */}
//             <aside className="flex flex-col gap-6 lg:hidden mt-4">
//               <ContactAdmin />
//               <UserRules />
//               <ActivityLogUser />
//             </aside>
//           </>
//         )}
//       </main>

//       <ToastContainer />
//     </div>
//   );
// }

// export default UserPageRedirectRouter;












// ==================================== 11111111111111111111111

// "use client";

// import { ToastContainer } from "react-toastify";
// import { useSelector } from "react-redux";
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// import UserRules from "@/components/pages/players/UserRules";
// import UserHeading from "@/components/pages/users/UserHeading";
// import UserDetails from "@/components/shared/UserDetails";
// import ContactAdmin from "@/components/shared/ContactAdmin";
// import MinileaguePlayers from "@/components/pages/users/MinileaguePlayers";  // ✅ Only MinileaguePlayers (active for logged-in user)
// import InfoBar from "@/components/pages/users/InfoBar";
// import { Button } from "@/components/ui/button";
// import ActivityLogUser from "@/components/shared/ActivityLogUser";

// function UserPageRedirectRouter() {
//   const ladderId = useSelector((state) => state.user?.user?.ladder_id);
//   const [isLadderView, setIsLadderView] = useState(true);

//   const user = useSelector((state) => state.user?.user);

//   return (
//     <div className="flex flex-col bg-gray-800 min-h-screen">
//       {/* 🔹 Sticky Header */}
//       <header className="sticky top-0 z-50 backdrop-blur-md">
//         <div className="px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
//           {/* Left → UserHeading */}
//           <div className="w-full md:w-auto">
//             <UserHeading />
//           </div>

//           {/* Middle → Toggle */}
//           <div className="flex items-center gap-3 w-full md:w-auto justify-center">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setIsLadderView(!isLadderView)}
//               className="py-6 px-3 text-white bg-red-500 hover:bg-red-600 hover:text-white border-none"
//             >
//               {isLadderView ? "Ladder ON" : "Ladder OFF"}
//             </Button>

//             {/* Right → UserDetails */}
//             <div className="md:w-auto flex justify-end">
//               <UserDetails />
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* InfoBar */}
//       <div className="px-4 py-2">
//         <InfoBar />
//       </div>

//       {/* 🔹 Main Content - SAME LAYOUT AS LadderView */}
//       <main className="flex flex-col lg:flex-row w-full px-4 lg:px-0 gap-4 mx-auto">
//         {/* ✅ Players List - MinileaguePlayers (Active for logged-in user) */}
//         <AnimatePresence>
//           {isLadderView && (
//             <motion.div
//               key="ladder"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.4 }}
//               className="flex-1 lg:flex-2 w-full"
//             >
//               {ladderId ? (
//                 <MinileaguePlayers ladderId={ladderId} />
//               ) : (
//                 <p className="text-red-600 font-medium text-center py-8">
//                   No Ladder ID found. Please contact admin.
//                 </p>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* ✅ Sidebar - UserRules + ActivityLog */}
//         <AnimatePresence>
//           {(!isLadderView || window.innerWidth >= 1024) && (
//             <motion.div
//               key="sidebar"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.4 }}
//               className="flex-1 flex flex-col gap-6 lg:mt-0 mt-8 lg:w-full lg:max-w-[380px] xl:max-w-[550px]"
//             >
//               <ContactAdmin />
//               <UserRules />
//               <ActivityLogUser />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </main>

//       <ToastContainer />
//     </div>
//   );
// }

// export default UserPageRedirectRouter;









// ================================= 22222222222222222222222222222

// "use client";

// import { ToastContainer } from "react-toastify";
// import { useSelector } from "react-redux";
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// import UserRules from "@/components/pages/players/UserRules";
// import UserHeading from "@/components/pages/users/UserHeading";
// import UserDetails from "@/components/shared/UserDetails";
// import ContactAdmin from "@/components/shared/ContactAdmin";
// import MinileaguePlayers from "@/components/pages/users/MinileaguePlayers";
// import InfoBar from "@/components/pages/users/InfoBar";
// import { Button } from "@/components/ui/button";
// import ActivityLogUser from "@/components/shared/ActivityLogUser";

// // Components for other ladder types
// import DummyPlayerList from "@/components/shared/DummyPlayerList"; 
// // (bestof3, bestof5, winlose)

// function UserPageRedirectRouter() {
//   const [isLadderView, setIsLadderView] = useState(true);
//   const [isDesktop, setIsDesktop] = useState(false);

//   // Detect screen size safely
//   useEffect(() => {
//     const checkScreen = () => setIsDesktop(window.innerWidth >= 1024);
//     checkScreen();
//     window.addEventListener("resize", checkScreen);
//     return () => window.removeEventListener("resize", checkScreen);
//   }, []);

//   const ladderId = useSelector((state) => state.user?.user?.ladder_id);

//   // --- Detect Ladder Type Correctly ---
//   const ladderDetails = useSelector((state) => {
//     const ladder = state.player?.players?.[ladderId];

//     // fallback when player slice not loaded yet
//     if (!ladder || !ladder.ladderDetails) {
//       return { type: state.user?.user?.ladder_type };
//     }

//     return ladder.ladderDetails;
//   });

//   const ladderType = ladderDetails?.type || "winlose";

//   // --- Switch component based on ladder type ---
//   const getPlayersComponent = () => {
//     switch (ladderType) {
//       case "minileague":
//         return <MinileaguePlayers ladderId={ladderId} />;
//       case "bestof3":
//       case "bestof5":
//       case "winlose":
//       default:
//         return <DummyPlayerList ladderId={ladderId} />;
//     }
//   };

//   return (
//     <div className="flex flex-col bg-gray-800 min-h-screen">
//       {/* Sticky Header */}
//       <header className="sticky top-0 z-50 backdrop-blur-md">
//         <div className="px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          
//           {/* Left → UserHeading */}
//           <div className="w-full md:w-auto">
//             <UserHeading />
//           </div>

//           {/* Middle Toggle */}
//           <div className="flex items-center gap-3 w-full md:w-auto justify-center">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setIsLadderView(!isLadderView)}
//               className="py-6 px-3 text-white bg-red-500 hover:bg-red-600 hover:text-white border-none"
//             >
//               {isLadderView ? "Ladder ON" : "Ladder OFF"}
//             </Button>

//             {/* Right → UserDetails */}
//             <div className="md:w-auto flex justify-end">
//               <UserDetails />
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* InfoBar */}
//       <div className="px-4 py-2">
//         <InfoBar />
//       </div>

//       {/* Main Content */}
//       <main className="flex flex-col lg:flex-row w-full px-4 lg:px-0 gap-4 mx-auto">

//         {/* Players List */}
//         <AnimatePresence>
//           {isLadderView && (
//             <motion.div
//               key="ladder"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.4 }}
//               className="flex-1 lg:flex-2 w-full"
//             >
//               {ladderId ? (
//                 getPlayersComponent()
//               ) : (
//                 <p className="text-red-600 font-medium text-center py-8">
//                   No Ladder ID found. Please contact admin.
//                 </p>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Sidebar (always visible on desktop, toggle on mobile) */}
//         <AnimatePresence>
//           {(!isLadderView || isDesktop) && (
//             <motion.div
//               key="sidebar"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.4 }}
//               className="flex-1 flex flex-col gap-6 lg:mt-0 mt-8 lg:w-full lg:max-w-[380px] xl:max-w-[550px]"
//             >
//               <ContactAdmin />
//               <UserRules />
//               <ActivityLogUser />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </main>

//       <ToastContainer />
//     </div>
//   );
// }

// export default UserPageRedirectRouter;











// ============================== 333333333333333333333333333

// "use client";

// import { ToastContainer } from "react-toastify";
// import { useSelector } from "react-redux";
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// import UserRules from "@/components/pages/players/UserRules";
// import UserHeading from "@/components/pages/users/UserHeading";
// import UserDetails from "@/components/shared/UserDetails";
// import ContactAdmin from "@/components/shared/ContactAdmin";
// import MinileaguePlayers from "@/components/pages/users/MinileaguePlayers";
// import InfoBar from "@/components/pages/users/InfoBar";
// import { Button } from "@/components/ui/button";
// import ActivityLogUser from "@/components/shared/ActivityLogUser";

// import DummyPlayerList from "@/components/shared/DummyPlayerList"; 
// import PlayersList from "@/components/pages/users/PlayersList";

// function UserPageRedirectRouter() {
//   const [isLadderView, setIsLadderView] = useState(true);
//   const [isDesktop, setIsDesktop] = useState(false);

//   // Detect screen width safely
//   useEffect(() => {
//     const checkScreen = () => setIsDesktop(window.innerWidth >= 1024);
//     checkScreen();
//     window.addEventListener("resize", checkScreen);
//     return () => window.removeEventListener("resize", checkScreen);
//   }, []);

//   const user = useSelector((state) => state.user?.user);
//   const loggedInUserId = user?.user_id; // ⭐ IMPORTANT

//   const ladderId = user?.ladder_id;

//   const ladderDetails = useSelector((state) => {
//     const ladder = state.player?.players?.[ladderId];
//     if (!ladder || !ladder.ladderDetails) {
//       return { type: state.user?.user?.ladder_type };
//     }
//     return ladder.ladderDetails;
//   });

//   const ladderType = ladderDetails?.type || "winlose";

//   // ⭐ EDITABLE FIX — pass loggedInUserId into component
//   const getPlayersComponent = () => {
//     switch (ladderType) {
//       case "minileague":
//         return (
//           <MinileaguePlayers 
//             ladderId={ladderId} 
//             editableUserId={loggedInUserId}  // ⭐ Only logged-in user editable
//           />
//         );

//       default:
//         return (
//           <PlayersList 
//             ladderId={ladderId} 
//             editableUserId={loggedInUserId} // ⭐ Only logged-in user editable
//           />
//         );
//     }
//   };

//   return (
//     <div className="flex flex-col bg-gray-800 min-h-screen">
      
//       {/* HEADER */}
//       <header className="sticky top-0 z-50 backdrop-blur-md">
//         <div className="px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">

//           <div className="w-full md:w-auto">
//             <UserHeading />
//           </div>

//           <div className="flex items-center gap-3 w-full md:w-auto justify-center">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setIsLadderView(!isLadderView)}
//               className="py-6 px-3 text-white bg-red-500 hover:bg-red-600 hover:text-white border-none"
//             >
//               {isLadderView ? "Ladder ON" : "Ladder OFF"}
//             </Button>

//             <div className="md:w-auto flex justify-end">
//               <UserDetails />
//             </div>
//           </div>

//         </div>
//       </header>

//       {/* INFO BAR */}
//       <div className="px-4 py-2">
//         <InfoBar />
//       </div>

//       {/* CONTENT */}
//       <main className="flex flex-col lg:flex-row w-full px-4 lg:px-0 gap-4 mx-auto">
        
//         {/* LADDER CONTENT */}
//         <AnimatePresence>
//           {isLadderView && (
//             <motion.div
//               key="ladder"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.4 }}
//               className="flex-1 lg:flex-2 w-full"
//             >
//               {ladderId ? getPlayersComponent() : (
//                 <p className="text-red-600 font-medium text-center py-8">
//                   No Ladder ID found. Please contact admin.
//                 </p>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* SIDEBAR */}
//         <AnimatePresence>
//           {(!isLadderView || isDesktop) && (
//             <motion.div
//               key="sidebar"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.4 }}
//               className="flex-1 flex flex-col gap-6 lg:mt-0 mt-8 lg:w-full lg:max-w-[380px] xl:max-w-[550px]"
//             >
//               <ContactAdmin />
//               <UserRules />
//               <ActivityLogUser />
//             </motion.div>
//           )}
//         </AnimatePresence>

//       </main>

//       <ToastContainer />
//     </div>
//   );
// }

// export default UserPageRedirectRouter;














// ====================== 4444444444444444444444 

"use client";

import { ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import UserRules from "@/components/pages/players/UserRules";
import UserHeading from "@/components/pages/users/UserHeading";
import UserDetails from "@/components/shared/UserDetails";
import ContactAdmin from "@/components/shared/ContactAdmin";
import MinileaguePlayers from "@/components/pages/users/MinileaguePlayers";
import InfoBar from "@/components/pages/users/InfoBar";
import { Button } from "@/components/ui/button";
import ActivityLogUser from "@/components/shared/ActivityLogUser";

import DummyPlayerList from "@/components/shared/DummyPlayerList"; 
import PlayersList from "@/components/pages/users/PlayersList";

function UserPageRedirectRouter() {
  const [isLadderView, setIsLadderView] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);

  // Detect screen width safely
  useEffect(() => {
    const checkScreen = () => setIsDesktop(window.innerWidth >= 1024);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const user = useSelector((state) => state.user?.user);
  const loggedInUserId = user?.user_id; // ⭐ IMPORTANT

  const ladderId = user?.ladder_id;

  const ladderDetails = useSelector((state) => {
    const ladder = state.player?.players?.[ladderId];
    if (!ladder || !ladder.ladderDetails) {
      return { type: state.user?.user?.ladder_type || "winlose" }; // ⭐ FIXED: Fallback ladder_type
    }
    return ladder.ladderDetails;
  });

  const ladderType = ladderDetails?.type || "winlose";

  // ⭐ FIXED: Always show players component regardless of ladderView state
  const getPlayersComponent = () => {
    if (!ladderId) {
      return (
        <p className="text-red-600 font-medium text-center py-8">
          No Ladder ID found. Please contact admin.
        </p>
      );
    }

    switch (ladderType) {
      case "minileague":
        return (
          <MinileaguePlayers 
            ladderId={ladderId} 
            editableUserId={loggedInUserId}
          />
        );

      default:
        return (
          <PlayersList 
            ladderId={ladderId} 
            editableUserId={loggedInUserId}
          />
        );
    }
  };

  return (
    <div className="flex flex-col bg-gray-800 min-h-screen">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md">
        <div className="px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">

          <div className="w-full md:w-auto">
            <UserHeading />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLadderView(!isLadderView)}
              className="py-6 px-3 text-white bg-red-500 hover:bg-red-600 hover:text-white border-none"
            >
              {isLadderView ? "Ladder ON" : "Ladder OFF"}
            </Button>

            <div className="md:w-auto flex justify-end">
              <UserDetails />
            </div>
          </div>

        </div>
      </header>

      {/* INFO BAR */}
      <div className="px-4 py-2">
        <InfoBar />
      </div>

      {/* CONTENT */}
      <main className="flex flex-col lg:flex-row w-full px-4 lg:px-0 gap-4 mx-auto">
        
        {/* LADDER CONTENT - ⭐ FIXED: Always render players */}
        <AnimatePresence>
          <motion.div
            key="ladder"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex-1 lg:flex-2 w-full"
          >
            {getPlayersComponent()}
          </motion.div>
        </AnimatePresence>

        {/* SIDEBAR */}
        <AnimatePresence>
          {(!isLadderView || isDesktop) && (
            <motion.div
              key="sidebar"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex-1 flex flex-col gap-6 lg:mt-0 mt-8 lg:w-full lg:max-w-[380px] xl:max-w-[550px]"
            >
              <ContactAdmin />
              <UserRules />
              <ActivityLogUser />
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      <ToastContainer />
    </div>
  );
}

export default UserPageRedirectRouter;

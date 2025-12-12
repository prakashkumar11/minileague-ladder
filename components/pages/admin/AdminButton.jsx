// import React, { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { toast } from "react-toastify";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import UploadPlayerLists from "../uploadCsv/UploadPlayerLists";
// import { paymentPage } from "@/helper/RouteName";
// import axios from "axios";
// import { useDispatch, useSelector } from "react-redux";
// import AddRemoveBox from "./AddRemoveBox";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { fetchGradebars } from "@/redux/slices/gradebarSlice";
// import EditGradebarDialog from "./EditGradebarDialog";

// const AdminButton = () => {
//   const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const dispatch = useDispatch();

//   const [openEditDialog, setOpenEditDialog] = useState(false);
//   const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
//   const [openUploadDialog, setOpenUploadDialog] = useState(false);
//   const [openAddPlayerDialog, setOpenAddPlayerDialog] = useState(false);
//   const [localLoading, setLocalLoading] = useState(false);

//   const ladderId = searchParams.get("ladder_id");
//   const { gradebarDetails } = useSelector((state) => state.gradebar);

//   useEffect(() => {
//     if (ladderId) {
//       dispatch(fetchGradebars(ladderId));
//     }
//   }, [ladderId, dispatch]);

//   // RESET LADDER LOGIC
//   const handleReset = async () => {
//     if (!ladderId) return toast.error("Ladder ID not found.");
//     setLocalLoading(true);
//     try {
//       await axios.get(
//         `https://ne-games.com/leaderBoard/api/user/Resetleaderboard?ladder_id=${ladderId}`,
//         { headers: { APPKEY } }
//       );
//       toast.success("Leaderboard has been reset!");
//       setOpenConfirmDialog(false);
//       setOpenUploadDialog(true);
//     } catch (err) {
//       toast.error("Failed to reset leaderboard.");
//     } finally {
//       setLocalLoading(false);
//     }
//   };
//   // UPGRADE
//   const handleUpgrade = () => router.push(paymentPage);
//   // EDIT SECTIONS
//   const handleEditSection = () => setOpenEditDialog(true);

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-3 py-4 md:px-7 md:py-7 bg-gradient-to-br from-[#181c29] via-[#21294a] to-[#1b2232] rounded-2xl shadow-xl">
//       {/* RESET LADDER */}
//       <Dialog open={openConfirmDialog} onOpenChange={setOpenConfirmDialog}>
//         <DialogTrigger asChild>
//           <Button
//             className="bg-gradient-to-r from-blue-950 via-[#111b19] border border-gray-400 text-white font-bold shadow-lg transition-all rounded-xl duration-300 ease-in-out py-8 md:py-5 sm:py-5 px-3 w-full hover:bg-blue-950 hover:scale-105 hover:shadow-xl"
//             disabled={localLoading}
//             onClick={() => setOpenConfirmDialog(true)}
//           >
//             RESET<br />LADDER
//           </Button>
//         </DialogTrigger>
//         <DialogContent className="bg-[#22273e] rounded-lg shadow-lg border border-[#313546] sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle className="text-white">Confirm Reset</DialogTitle>
//           </DialogHeader>
//           {localLoading ? (
//             <div className="text-center py-4 text-gray-300">Please wait...</div>
//           ) : (
//             <>
//               <p className="text-sm mb-4 text-gray-400">
//                 THIS WILL DELETE THE PRESENT LADDER – ARE YOU SURE?
//               </p>
//               <div className="flex justify-end gap-2">
//                 <Button variant="outline" onClick={() => setOpenConfirmDialog(false)} className="bg-[#34394a] text-white border-gray-500 hover:bg-[#112936]">
//                   Cancel
//                 </Button>
//                 <Button
//                   className="bg-gradient-to-r from-red-600 to-pink-500 text-white font-bold hover:scale-105 transition-all"
//                   onClick={handleReset}
//                   disabled={localLoading}
//                 >
//                   Yes, Reset
//                 </Button>
//               </div>
//             </>
//           )}
//         </DialogContent>
//       </Dialog>
//       {/* UPLOAD PLAYER LIST */}
//       <Dialog open={openUploadDialog} onOpenChange={setOpenUploadDialog}>
//         <DialogContent className="bg-[#22273e] rounded-lg shadow-lg border border-[#313546] sm:max-w-xl">
//           <DialogHeader>
//             <DialogTitle className="text-white">Upload CSV</DialogTitle>
//           </DialogHeader>
//           <UploadPlayerLists
//             ladderId={ladderId}
//             onSuccessClose={() => {
//               setOpenUploadDialog(false);
//               dispatch(fetchLeaderboard({ ladder_id: ladderId }));
//               dispatch(fetchGradebars(ladderId));
//               toast.success("Players uploaded successfully!");
//             }}
//           />
//         </DialogContent>
//       </Dialog>
//       {/* ADD/REMOVE/MOVE PLAYER */}
//       <Dialog open={openAddPlayerDialog} onOpenChange={setOpenAddPlayerDialog}>
//         <DialogTrigger asChild>
//           <Button
//             onClick={() => setOpenAddPlayerDialog(true)}
//             className="bg-gradient-to-r from-blue-950 via-[#111b19] border border-gray-400 text-white font-bold shadow-lg transition-all rounded-xl duration-300 ease-in-out  py-8 md:py-5 sm:py-5  px-3 w-full hover:bg-blue-950 hover:scale-105 hover:shadow-xl"
//           >
//             ADD/REMOVE<br />MOVE PLAYER
//           </Button>
//         </DialogTrigger>
//         <DialogContent className="bg-[#22273e] rounded-lg shadow-lg border border-[#313546] sm:max-w-md">
//           <AddRemoveBox />
//         </DialogContent>
//       </Dialog>
//       {/* GRADEBAR EDITING */}
//       <EditGradebarDialog
//         open={openEditDialog}
//         onClose={() => setOpenEditDialog(false)}
//         ladderId={ladderId}
//         gradebarDetails={gradebarDetails}
//       />
//       {/* PURCHASE LADDER */}
//       <Button
//         onClick={handleUpgrade}
//         className="bg-gradient-to-r from-blue-950 via-[#111b19] border border-gray-400 text-white font-bold transition-all shadow-lg rounded-xl  py-8 md:py-5 sm:py-5 px-3 w-full hover:scale-105 hover:shadow-2xl hover:bg-blue-800"
//       >
//         PURCHASE<br />LADDER
//       </Button>
//     </div>
//   );
// };

// export default AdminButton;

// ========================================== For Changes Minileague 10-12-2025 =====================


// import React, { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { toast } from "react-toastify";
// import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { paymentPage } from "@/helper/RouteName";
// import axios from "axios";
// import { useDispatch, useSelector } from "react-redux";
// import AddRemoveBox from "./AddRemoveBox";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { fetchGradebars } from "@/redux/slices/gradebarSlice";
// import EditGradebarDialog from "./EditGradebarDialog";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";

// const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

// const AdminButton = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const dispatch = useDispatch();

//   const [openEditDialog, setOpenEditDialog] = useState(false);
//   const [openAddPlayerDialog, setOpenAddPlayerDialog] = useState(false);

//   // ✅ SEPARATE LOADING
//   const [zeroLoading, setZeroLoading] = useState(false);
//   const [updateLoading, setUpdateLoading] = useState(false);

//   const ladderId = searchParams.get("ladder_id");
//   const { gradebarDetails } = useSelector((state) => state.gradebar);

//   useEffect(() => {
//     if (ladderId) dispatch(fetchGradebars(ladderId));
//   }, [ladderId, dispatch]);

//   // ===================== ZERO SCORE =====================
//   const handleZeroScore = async () => {
//     if (!ladderId) return toast.error("Ladder ID not found.");
//     if (zeroLoading) return;

//     setZeroLoading(true);
//     try {
//       const res = await axios.get(
//         "https://ne-games.com/leaderBoard/api/user/resetscore",
//         {
//           params: { ladder_id: ladderId },
//           headers: { APPKEY },
//         }
//       );

//       if (res?.data?.status === 200) {
//         toast.success("Leaderboard has been reset to Zero ");
//         dispatch(fetchMiniLeague({ ladder_id: ladderId, type: "minileague" }));
//         dispatch(fetchLeaderboard({ ladder_id: ladderId }));
//       } else {
//         toast.error(res?.data?.message || "Reset failed");
//       }
//     } catch (err) {
//       toast.error("Failed to reset leaderboard ");
//     } finally {
//       setZeroLoading(false);
//     }
//   };

//   // ===================== UPDATE MINI LEAGUE =====================
//   const handleUpdate = async () => {
//     if (!ladderId) return toast.error("Ladder ID not found.");
//     if (updateLoading) return;

//     setUpdateLoading(true);
//     try {
//       const res = await axios.get(
//         "https://ne-games.com/leaderBoard/api/user/update/minileague",
//         {
//           params: { ladder_id: ladderId },
//           headers: { APPKEY },
//         }
//       );

//       if (res?.data?.status === 200) {
//         toast.success("Mini League updated successfully ", {autoClose: 2000});
//         dispatch(fetchMiniLeague({ ladder_id: ladderId, type: "minileague" }));
//         dispatch(fetchLeaderboard({ ladder_id: ladderId }));
//       } else {
//         toast.error(res?.data?.message || "Update failed");
//       }
//     } catch (err) {
//       toast.error("Failed to update Mini League ");
//     } finally {
//       setUpdateLoading(false);
//     }
//   };

//   // ===================== PURCHASE =====================
//   const handleUpgrade = () => router.push(paymentPage);

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-3 py-4 md:px-7 md:py-7 bg-gradient-to-br from-[#181c29] via-[#21294a] to-[#1b2232] rounded-2xl shadow-xl">

//       {/* ✅ ZERO */}
//       <Button
//         type="button"
//         onClick={handleZeroScore}
//         disabled={zeroLoading}
//         className={`bg-gradient-to-r from-blue-950 via-[#111b19]
//           border border-gray-400 text-white font-bold shadow-lg
//           transition-all rounded-xl duration-300 ease-in-out
//           py-8 md:py-5 sm:py-5 px-3 w-full
//           ${zeroLoading ? "opacity-60 cursor-not-allowed" : ""}`}
//       >
//         {zeroLoading ? "RESETTING..." : "ZERO"}
//       </Button>

//       {/* ✅ UPDATE */}
//       <Button
//         type="button"
//         onClick={handleUpdate}
//         disabled={updateLoading}
//         className={`bg-gradient-to-r from-blue-950 via-[#111b19]
//           border border-gray-400 text-white font-bold shadow-lg
//           transition-all rounded-xl duration-300 ease-in-out
//           py-8 md:py-5 sm:py-5 px-3 w-full
//           ${updateLoading ? "opacity-60 cursor-not-allowed" : ""}`}
//       >
//         {updateLoading ? "UPDATING..." : "UPDATE"}
//       </Button>

//       {/* ✅ ADD / REMOVE PLAYER */}
//       <Dialog open={openAddPlayerDialog} onOpenChange={setOpenAddPlayerDialog}>
//         <DialogTrigger asChild>
//           <Button type="button" className="bg-gradient-to-r from-blue-950 via-[#111b19]
//           border border-gray-400 text-white font-bold shadow-lg
//           transition-all rounded-xl duration-300 ease-in-out
//           py-8 md:py-5 sm:py-5 px-3 w-full">
//             ADD / REMOVE <br /> MOVE PLAYER
//           </Button>
//         </DialogTrigger>
//         <DialogContent>
//           <AddRemoveBox />
//         </DialogContent>
//       </Dialog>

//       {/* ✅ EDIT GRADEBAR */}
//       <EditGradebarDialog
//         open={openEditDialog}
//         onClose={() => setOpenEditDialog(false)}
//         ladderId={ladderId}
//         gradebarDetails={gradebarDetails}
//       />

//       {/* ✅ PURCHASE */}
//       <Button type="button" onClick={handleUpgrade} className="bg-gradient-to-r from-blue-950 via-[#111b19]
//           border border-gray-400 text-white font-bold shadow-lg
//           transition-all rounded-xl duration-300 ease-in-out
//           py-8 md:py-5 sm:py-5 px-3 w-full">
//         PURCHASE <br /> LADDER
//       </Button>
//     </div>
//   );
// };

// export default AdminButton;













// ================================== alert dialog fix version ===================

// import React, { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { toast } from "react-toastify";
// import {
//   Dialog,
//   DialogContent,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";
// import { Button } from "@/components/ui/button";
// import { paymentPage } from "@/helper/RouteName";
// import axios from "axios";
// import { useDispatch, useSelector } from "react-redux";
// import AddRemoveBox from "./AddRemoveBox";
// import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
// import { fetchGradebars } from "@/redux/slices/gradebarSlice";
// import EditGradebarDialog from "./EditGradebarDialog";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";

// const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

// const AdminButton = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const dispatch = useDispatch();

//   const [openEditDialog, setOpenEditDialog] = useState(false);
//   const [openAddPlayerDialog, setOpenAddPlayerDialog] = useState(false);

//   const [zeroLoading, setZeroLoading] = useState(false);
//   const [updateLoading, setUpdateLoading] = useState(false);

//   // ✅ SUCCESS ALERT STATE
//   const [successOpen, setSuccessOpen] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");

//   const ladderId = searchParams.get("ladder_id");
//   const { gradebarDetails } = useSelector((state) => state.gradebar);

//   useEffect(() => {
//     if (ladderId) dispatch(fetchGradebars(ladderId));
//   }, [ladderId, dispatch]);

//   // ===================== ZERO SCORE =====================
//   const handleZeroScore = async () => {
//     if (!ladderId) return toast.error("Ladder ID not found.");
//     if (zeroLoading) return;

//     setZeroLoading(true);
//     try {
//       const res = await axios.get(
//         "https://ne-games.com/leaderBoard/api/user/resetscore",
//         {
//           params: { ladder_id: ladderId },
//           headers: { APPKEY },
//         }
//       );

//       if (res?.data?.status === 200) {
//         setSuccessMessage("Leaderboard has been reset to ZERO successfully ✅");
//         setSuccessOpen(true);

//         dispatch(fetchMiniLeague({ ladder_id: ladderId, type: "minileague" }));
//         dispatch(fetchLeaderboard({ ladder_id: ladderId }));
//       } else {
//         toast.error(res?.data?.message || "Reset failed");
//       }
//     } catch (err) {
//       toast.error("Failed to reset leaderboard ");
//     } finally {
//       setZeroLoading(false);
//     }
//   };

//   // ===================== UPDATE MINI LEAGUE =====================
//   const handleUpdate = async () => {
//     if (!ladderId) return toast.error("Ladder ID not found.");
//     if (updateLoading) return;

//     setUpdateLoading(true);
//     try {
//       const res = await axios.get(
//         "https://ne-games.com/leaderBoard/api/user/update/minileague",
//         {
//           params: { ladder_id: ladderId },
//           headers: { APPKEY },
//         }
//       );

//       if (res?.data?.status === 200) {
//         setSuccessMessage("Mini League updated successfully ✅");
//         setSuccessOpen(true);

//         dispatch(fetchMiniLeague({ ladder_id: ladderId, type: "minileague" }));
//         dispatch(fetchLeaderboard({ ladder_id: ladderId }));
//       } else {
//         toast.error(res?.data?.message || "Update failed");
//       }
//     } catch (err) {
//       toast.error("Failed to update Mini League ");
//     } finally {
//       setUpdateLoading(false);
//     }
//   };

//   // ===================== PURCHASE =====================
//   const handleUpgrade = () => router.push(paymentPage);

//   return (
//     <>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-3 py-4 md:px-7 md:py-7 bg-gradient-to-br from-[#181c29] via-[#21294a] to-[#1b2232] rounded-2xl shadow-xl">

//         {/* ✅ ZERO */}
//         <Button
//           type="button"
//           onClick={handleZeroScore}
//           disabled={zeroLoading}
//           className={`bg-gradient-to-r from-blue-950 via-[#111b19]
//             border border-gray-400 text-white font-bold shadow-lg
//             transition-all rounded-xl duration-300 ease-in-out
//             py-8 md:py-5 sm:py-5 px-3 w-full
//             ${zeroLoading ? "opacity-60 cursor-not-allowed" : ""}`}
//         >
//           {zeroLoading ? "RESETTING..." : "ZERO"}
//         </Button>

//         {/* ✅ UPDATE */}
//         <Button
//           type="button"
//           onClick={handleUpdate}
//           disabled={updateLoading}
//           className={`bg-gradient-to-r from-blue-950 via-[#111b19]
//             border border-gray-400 text-white font-bold shadow-lg
//             transition-all rounded-xl duration-300 ease-in-out
//             py-8 md:py-5 sm:py-5 px-3 w-full
//             ${updateLoading ? "opacity-60 cursor-not-allowed" : ""}`}
//         >
//           {updateLoading ? "UPDATING..." : "UPDATE"}
//         </Button>

//         {/* ✅ ADD / REMOVE PLAYER */}
//         <Dialog open={openAddPlayerDialog} onOpenChange={setOpenAddPlayerDialog}>
//           <DialogTrigger asChild>
//             <Button type="button" className="bg-gradient-to-r from-blue-950 via-[#111b19]
//               border border-gray-400 text-white font-bold shadow-lg
//               transition-all rounded-xl duration-300 ease-in-out
//               py-8 md:py-5 sm:py-5 px-3 w-full">
//               ADD / REMOVE <br /> MOVE PLAYER
//             </Button>
//           </DialogTrigger>
//           <DialogContent>
//             <AddRemoveBox />
//           </DialogContent>
//         </Dialog>

//         {/* ✅ EDIT GRADEBAR */}
//         <EditGradebarDialog
//           open={openEditDialog}
//           onClose={() => setOpenEditDialog(false)}
//           ladderId={ladderId}
//           gradebarDetails={gradebarDetails}
//         />

//         {/* ✅ PURCHASE */}
//         <Button
//           type="button"
//           onClick={handleUpgrade}
//           className="bg-gradient-to-r from-blue-950 via-[#111b19]
//             border border-gray-400 text-white font-bold shadow-lg
//             transition-all rounded-xl duration-300 ease-in-out
//             py-8 md:py-5 sm:py-5 px-3 w-full"
//         >
//           PURCHASE <br /> LADDER
//         </Button>
//       </div>

//       {/* ✅ SUCCESS ALERT DIALOG */}
//       <AlertDialog open={successOpen} onOpenChange={setSuccessOpen}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>✅ Success</AlertDialogTitle>
//             <AlertDialogDescription>
//               {successMessage}
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogAction onClick={() => setSuccessOpen(false)}>
//               OK
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   );
// };

// export default AdminButton;












// =============================

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { paymentPage } from "@/helper/RouteName";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import AddRemoveBox from "./AddRemoveBox";
import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
import { fetchGradebars } from "@/redux/slices/gradebarSlice";
import EditGradebarDialog from "./EditGradebarDialog";
import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";

const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

const AdminButton = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();

  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openAddPlayerDialog, setOpenAddPlayerDialog] = useState(false);

  const [zeroLoading, setZeroLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);

  // ✅ CONFIRMATION DIALOG STATE
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmType, setConfirmType] = useState(""); // "zero" | "update"

  // ✅ SUCCESS ALERT STATE
  const [successOpen, setSuccessOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const ladderId = searchParams.get("ladder_id");
  const { gradebarDetails } = useSelector((state) => state.gradebar);

  useEffect(() => {
    if (ladderId) dispatch(fetchGradebars(ladderId));
  }, [ladderId, dispatch]);

  // ===================== ZERO SCORE =====================
  const handleZeroScore = async () => {
    if (!ladderId) return toast.error("Ladder ID not found.");
    if (zeroLoading) return;

    setZeroLoading(true);
    try {
      const res = await axios.get(
        "https://ne-games.com/leaderBoard/api/user/resetscore",
        {
          params: { ladder_id: ladderId },
          headers: { APPKEY },
        }
      );

      if (res?.data?.status === 200) {
        setSuccessMessage("Leaderboard has been reset to ZERO successfully ✅");
        setSuccessOpen(true);

        dispatch(fetchMiniLeague({ ladder_id: ladderId, type: "minileague" }));
        dispatch(fetchLeaderboard({ ladder_id: ladderId }));
      } else {
        toast.error(res?.data?.message || "Reset failed");
      }
    } catch (err) {
      toast.error("Failed to reset leaderboard ");
    } finally {
      setZeroLoading(false);
    }
  };

  // ===================== UPDATE MINI LEAGUE =====================
  const handleUpdate = async () => {
    if (!ladderId) return toast.error("Ladder ID not found.");
    if (updateLoading) return;

    setUpdateLoading(true);
    try {
      const res = await axios.get(
        "https://ne-games.com/leaderBoard/api/user/update/minileague",
        {
          params: { ladder_id: ladderId },
          headers: { APPKEY },
        }
      );

      if (res?.data?.status === 200) {
        setSuccessMessage("Mini League updated successfully ✅");
        setSuccessOpen(true);

        dispatch(fetchMiniLeague({ ladder_id: ladderId, type: "minileague" }));
        dispatch(fetchLeaderboard({ ladder_id: ladderId }));
      } else {
        toast.error(res?.data?.message || "Update failed");
      }
    } catch (err) {
      toast.error("Failed to update Mini League ");
    } finally {
      setUpdateLoading(false);
    }
  };

  // ✅ CONFIRM HANDLER
  const handleConfirmAction = () => {
    setConfirmOpen(false);

    if (confirmType === "zero") {
      handleZeroScore();
    }

    if (confirmType === "update") {
      handleUpdate();
    }
  };

  // ===================== PURCHASE =====================
  const handleUpgrade = () => router.push(paymentPage);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-3 py-4 md:px-7 md:py-7 bg-gradient-to-br from-[#181c29] via-[#21294a] to-[#1b2232] rounded-2xl shadow-xl">

        {/* ZERO */}
        <Button
          type="button"
          onClick={() => {
            setConfirmType("zero");
            setConfirmOpen(true);
          }}
          disabled={zeroLoading}
          className={`bg-gradient-to-r from-blue-950 via-[#111b19]
            border border-gray-400 text-white font-bold shadow-lg
            transition-all rounded-xl duration-300 ease-in-out
            py-8 md:py-5 sm:py-5 px-3 w-full
            ${zeroLoading ? "opacity-60 cursor-not-allowed" : ""}`}
        >
          {zeroLoading ? "RESETTING..." : "ZERO"}
        </Button>

        {/* ✅ UPDATE */}
        <Button
          type="button"
          onClick={() => {
            setConfirmType("update");
            setConfirmOpen(true);
          }}
          disabled={updateLoading}
          className={`bg-gradient-to-r from-blue-950 via-[#111b19]
            border border-gray-400 text-white font-bold shadow-lg
            transition-all rounded-xl duration-300 ease-in-out
            py-8 md:py-5 sm:py-5 px-3 w-full
            ${updateLoading ? "opacity-60 cursor-not-allowed" : ""}`}
        >
          {updateLoading ? "UPDATING..." : "UPDATE"}
        </Button>

        {/* ✅ ADD / REMOVE PLAYER */}
        <Dialog open={openAddPlayerDialog} onOpenChange={setOpenAddPlayerDialog}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-950 via-[#111b19]
              border border-gray-400 text-white font-bold shadow-lg
              transition-all rounded-xl duration-300 ease-in-out
              py-8 md:py-5 sm:py-5 px-3 w-full">
              ADD / REMOVE <br /> MOVE PLAYER
            </Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle className="sr-only">Add or Remove Player</DialogTitle>
            </DialogHeader>
            <AddRemoveBox />
          </DialogContent>
        </Dialog>

        {/* ✅ EDIT GRADEBAR */}
        <EditGradebarDialog
          open={openEditDialog}
          onClose={() => setOpenEditDialog(false)}
          ladderId={ladderId}
          gradebarDetails={gradebarDetails}
        />

        {/* ✅ PURCHASE */}
        <Button
          type="button"
          onClick={handleUpgrade}
          className="bg-gradient-to-r from-blue-950 via-[#111b19]
            border border-gray-400 text-white font-bold shadow-lg
            transition-all rounded-xl duration-300 ease-in-out
            py-8 md:py-5 sm:py-5 px-3 w-full"
        >
          PURCHASE <br /> LADDER
        </Button>
      </div>

      {/* ✅ CONFIRMATION DIALOG */}
      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              {confirmType === "zero"
                ? "This will reset all player scores to ZERO."
                : "This will update the Mini League leaderboard."}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmAction}>
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ✅ SUCCESS ALERT DIALOG */}
      <AlertDialog open={successOpen} onOpenChange={setSuccessOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle> Success</AlertDialogTitle>
            <AlertDialogDescription>
              {successMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setSuccessOpen(false)}>
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default AdminButton;


// 'use client';

// import { useState, useEffect } from "react";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import Image from "next/image";
// import { Button } from "@/components/ui/button";
// import axios from "axios";
// import { useSelector, useDispatch } from "react-redux";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { useSearchParams } from "next/navigation";
// import { Skeleton } from "@/components/ui/skeleton";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog";

// export default function MinileagueAddPlayer({ onClose }) {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");

//   // ✅ Fetch sections from mini league slice
//   const miniLeagueSections = useSelector((state) => state.minileague.data || []);
//   const [selectedSection, setSelectedSection] = useState("");

//   const [profileImage, setProfileImage] = useState(null);
//   const [profileFile, setProfileFile] = useState(null);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [rank, setRank] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [welcomeMsg, setWelcomeMsg] = useState("");
//   const [showDialog, setShowDialog] = useState(false);

//   const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

//   // Fetch mini-league sections on mount
//   useEffect(() => {
//     if (ladder_id) {
//       dispatch(fetchMiniLeague({ ladder_id }));
//     }
//   }, [ladder_id, dispatch]);

//   const handleImageChange = (e) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setProfileFile(file);
//       const reader = new FileReader();
//       reader.onloadend = () => setProfileImage(reader.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!name || !email || !ladder_id || !selectedSection) {
//       setWelcomeMsg("Please fill all required fields including Section.");
//       setShowDialog(true);
//       return;
//     }

//     setSubmitting(true);

//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("email", email);
//     formData.append("ladder_id", ladder_id);
//     formData.append("section", selectedSection); // ✅ Section sent to API
//     if (rank) formData.append("rank", rank);
//     if (phone) formData.append("phone", phone);
//     if (profileFile) formData.append("file", profileFile);

//     try {
//       const response = await axios.post(
//         "https://ne-games.com/leaderBoard/api/user/minileagueaddbyadmin",
//         formData,
//         { headers: { APPKEY } }
//       );

//       if (response.data.status === 200) {
//         setWelcomeMsg(`Welcome ${name}! ${response.data.success_message}`);
//         setShowDialog(true);

//         // Refresh mini-league data
//         setLoading(true);
//         await dispatch(fetchMiniLeague({ ladder_id }));
//         setLoading(false);
//       } else {
//         setWelcomeMsg("Player already exist !");
//         setShowDialog(true);
//       }
//     } catch (error) {
//       setWelcomeMsg(
//         "Error: " + (error.response?.data?.message || error.message)
//       );
//       setShowDialog(true);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="space-y-4 p-4 w-[300px]">
//         <Skeleton className="h-24 w-full rounded-md" />
//         <Skeleton className="h-10 w-full" />
//         <Skeleton className="h-10 w-full" />
//         <Skeleton className="h-10 w-full" />
//         <Skeleton className="h-10 w-full" />
//         <Skeleton className="h-10 w-[40%]" />
//       </div>
//     );
//   }

//   return (
//     <>
//       <div className="max-w-sm border p-4 rounded-md shadow-md space-y-4 bg-gray-800">

//         {/* Profile Upload */}
//         <div className="relative h-24 rounded-md flex items-center justify-center">
//           {profileImage ? (
//             <Image src={profileImage} alt="Profile" width={50} height={50} className="rounded-full" />
//           ) : (
//             <Image src="/logo.jpg" alt="Default Avatar" width={50} height={50} className="rounded-full" />
//           )}
//           <input
//             type="file"
//             accept="image/*"
//             onChange={handleImageChange}
//             className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
//           />
//         </div>

//         {/* Form Fields */}
//         <div className="space-y-2">
//           <Label className="flex items-center gap-1">
//             {/* <span className="text-red-500">*</span> */}
//              <span className="text-white font-semibold text-lg">Name:</span>
//           </Label>
//           <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" required />

//           <Label className="flex items-center gap-1">
//            <span className="text-white font-semibold text-lg">Email id:</span>
//           </Label>
//           <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" required />

//           <Label>Phone (Optional)</Label>
//           <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter phone number" />

//           {/* Section Dropdown */}
//           <Label className="flex items-center gap-1">
//             {/* <span className="text-red-500">*</span> Section: */}
//             <span className="text-white font-semibold text-lg">Section:</span>
//           </Label>
//           <select
//             className="w-full border rounded-md px-3 py-2 text-sm"
//             value={selectedSection}
//             onChange={(e) => setSelectedSection(e.target.value)}
//             required
//           >
//             <option value="">Select Section</option>
//             {miniLeagueSections.map((sec, idx) => (
//               <option key={idx} value={sec.section}>
//                 {sec.section}
//               </option>
//             ))}
//           </select>

//           <Label className="flex items-center gap-1">
//             <span className="text-red-500">*</span> Place Number in the ladder
//           </Label>
//           <Input type="number" value={rank} onChange={(e) => setRank(e.target.value)} placeholder="Enter number" required />
//         </div>

//         {/* Submit Button */}
//         <div className="flex gap-4">
//           <Button
//             onClick={handleSubmit}
//             disabled={submitting}
//             className="bg-blue-600 rounded-none font-semibold hover:bg-blue-700"
//           >
//             {submitting ? "Adding..." : "Add Player"}
//           </Button>
//           <div className="flex mt-2 gap-1">
//             <span className="text-red-500 text-3xl">*</span> = Mandatory
//           </div>
//         </div>
//       </div>

//       {/* Confirmation Dialog */}
//       <Dialog open={showDialog} onOpenChange={setShowDialog}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Player Added</DialogTitle>
//           </DialogHeader>
//           <p className="font-semibold text-md text-center py-2">{welcomeMsg}</p>
//           <DialogFooter>
//             <Button
//               onClick={() => {
//                 setShowDialog(false);
//                 onClose();
//               }}
//             >
//               OK
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }













// ============================ 

// "use client";

// import { useState, useEffect } from "react";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import Image from "next/image";
// import { Button } from "@/components/ui/button";
// import axios from "axios";
// import { useSelector, useDispatch } from "react-redux";
// import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
// import { useSearchParams } from "next/navigation";
// import { Skeleton } from "@/components/ui/skeleton";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog";

// export default function MinileagueAddPlayer({ onClose }) {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const ladder_id = searchParams.get("ladder_id");

//   const miniLeagueSections = useSelector(
//     (state) => state.minileague.data || []
//   );
//   const [selectedSection, setSelectedSection] = useState("");

//   const [profileImage, setProfileImage] = useState(null);
//   const [profileFile, setProfileFile] = useState(null);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [rank, setRank] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [welcomeMsg, setWelcomeMsg] = useState("");
//   const [showDialog, setShowDialog] = useState(false);

//   const APPKEY =
//     "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

//   useEffect(() => {
//     if (ladder_id) {
//       dispatch(fetchMiniLeague({ ladder_id }));
//     }
//   }, [ladder_id, dispatch]);

//   const handleImageChange = (e) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setProfileFile(file);
//       const reader = new FileReader();
//       reader.onloadend = () => setProfileImage(reader.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!name || !email || !ladder_id || !selectedSection) {
//       setWelcomeMsg("Please fill all required fields including Section.");
//       setShowDialog(true);
//       return;
//     }

//     setSubmitting(true);

//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("email", email);
//     formData.append("ladder_id", ladder_id);
//     formData.append("section", selectedSection);
//     if (rank) formData.append("rank", rank);
//     if (phone) formData.append("phone", phone);
//     if (profileFile) formData.append("file", profileFile);

//     try {
//       const response = await axios.post(
//         "https://ne-games.com/leaderBoard/api/user/minileagueaddbyadmin",
//         formData,
//         { headers: { APPKEY } }
//       );

//       if (response.data.status === 200) {
//         setWelcomeMsg(`Welcome ${name}! ${response.data.success_message}`);
//         setShowDialog(true);

//         setLoading(true);
//         await dispatch(fetchMiniLeague({ ladder_id }));
//         setLoading(false);
//       } else {
//         setWelcomeMsg("Player already exist !");
//         setShowDialog(true);
//       }
//     } catch (error) {
//       setWelcomeMsg(
//         "Error: " + (error.response?.data?.message || error.message)
//       );
//       setShowDialog(true);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="space-y-4 p-4 w-[320px]">
//         <Skeleton className="h-24 w-full rounded-xl" />
//         <Skeleton className="h-10 w-full rounded-md" />
//         <Skeleton className="h-10 w-full rounded-md" />
//         <Skeleton className="h-10 w-full rounded-md" />
//         <Skeleton className="h-10 w-full rounded-md" />
//         <Skeleton className="h-10 w-[40%] rounded-md" />
//       </div>
//     );
//   }

//   return (
//     <>
//       <div className="relative">
//         <div
//           className="
//             max-w-sm w-full
//             rounded-2xl
//             border border-white/10
//             bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950/80
//             shadow-[0_0_40px_rgba(15,23,42,0.8)]
//             backdrop-blur-xl
//             p-5
//             space-y-4
//             text-slate-100
//           "
//         >
//           {/* Header */}
//           <div className="flex items-center justify-between mb-1">
//             <div>
//               <h2 className="text-lg font-semibold tracking-tight">
//                 Add Player to Mini League
//               </h2>
//               <p className="text-xs text-slate-400">
//                 Fill in the details to place player in ladder.
//               </p>
//             </div>
//             <span className="rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] px-2 py-1 font-medium border border-emerald-500/30">
//               Admin
//             </span>
//           </div>

//           {/* Profile Upload */}
//           <div className="flex items-center gap-4 pt-1">
//             <div className="relative">
//               <div
//                 className="
//                   h-14 w-14 rounded-full
//                   border border-slate-700
//                   bg-slate-900/80
//                   overflow-hidden
//                   shadow-lg
//                 "
//               >
//                 <Image
//                   src={profileImage || "/logo.jpg"}
//                   alt="Profile"
//                   width={56}
//                   height={56}
//                   className="h-full w-full object-cover"
//                 />
//               </div>

//               <label
//                 className="
//                   absolute -bottom-1 -right-1
//                   inline-flex h-6 w-6 items-center justify-center
//                   rounded-full border border-slate-700
//                   bg-slate-900 text-xs
//                   hover:bg-slate-800
//                   cursor-pointer
//                 "
//               >
//                 <span className="text-slate-200">✚</span>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handleImageChange}
//                   className="hidden"
//                 />
//               </label>
//             </div>

//             <div className="text-xs text-slate-400">
//               <p className="font-medium text-slate-300">
//                 Player avatar (optional)
//               </p>
//               <p>PNG, JPG up to 2MB.</p>
//             </div>
//           </div>

//           {/* Form Fields */}
//           <div className="space-y-3 pt-1">
//             <div className="space-y-1.5">
//               <Label className="flex items-center gap-1 text-xs text-slate-300">
//                 <span className="text-red-500">*</span>
//                 Name
//               </Label>
//               <Input
//                 className="h-9 bg-slate-900/60 border-slate-700/80 focus-visible:ring-slate-500 text-sm placeholder:text-slate-500"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="Enter player name"
//                 required
//               />
//             </div>

//             <div className="space-y-1.5">
//               <Label className="flex items-center gap-1 text-xs text-slate-300">
//                 <span className="text-red-500">*</span>
//                 Email
//               </Label>
//               <Input
//                 type="email"
//                 className="h-9 bg-slate-900/60 border-slate-700/80 focus-visible:ring-slate-500 text-sm placeholder:text-slate-500"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Enter email address"
//                 required
//               />
//             </div>

//             <div className="space-y-1.5">
//               <Label className="text-xs text-slate-300">Phone (optional)</Label>
//               <Input
//                 type="tel"
//                 className="h-9 bg-slate-900/60 border-slate-700/80 focus-visible:ring-slate-500 text-sm placeholder:text-slate-500"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 placeholder="Enter phone number"
//               />
//             </div>

//             <div className="space-y-1.5">
//               <Label className="flex items-center gap-1 text-xs text-slate-300">
//                 <span className="text-red-500">*</span>
//                 Section
//               </Label>
//               <select
//                 className="
//                   w-full h-9
//                   rounded-md
//                   border border-slate-700/80
//                   bg-slate-900/60
//                   text-sm text-slate-100
//                   px-2.5
//                   focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-0
//                 "
//                 value={selectedSection}
//                 onChange={(e) => setSelectedSection(e.target.value)}
//                 required
//               >
//                 <option className="bg-slate-900" value="">
//                   Select section
//                 </option>
//                 {miniLeagueSections.map((sec, idx) => (
//                   <option
//                     key={idx}
//                     value={sec.section}
//                     className="bg-slate-900"
//                   >
//                     {sec.section}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="space-y-1.5">
//               <Label className="flex items-center gap-1 text-xs text-slate-300">
//                 <span className="text-red-500">*</span>
//                 Ladder Position
//               </Label>
//               <Input
//                 type="number"
//                 className="h-9 bg-slate-900/60 border-slate-700/80 focus-visible:ring-slate-500 text-sm placeholder:text-slate-500"
//                 value={rank}
//                 onChange={(e) => setRank(e.target.value)}
//                 placeholder="Enter ladder position"
//                 required
//               />
//             </div>
//           </div>

//           {/* Footer actions */}
//           <div className="flex items-center justify-between pt-2">
//             <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
//               <span className="text-red-500 text-base leading-none">*</span>
//               <span>Required fields</span>
//             </div>

//             <div className="flex gap-2">
//               <Button
//                 variant="outline"
//                 className="h-9 rounded-md border-slate-700/80 bg-slate-900/60 text-xs text-slate-200 hover:bg-slate-800 hover:text-slate-50"
//                 type="button"
//                 onClick={onClose}
//               >
//                 Cancel
//               </Button>
//               <Button
//                 onClick={handleSubmit}
//                 disabled={submitting}
//                 className="
//                   h-9 rounded-md
//                   bg-emerald-500
//                   hover:bg-emerald-600
//                   text-xs font-semibold
//                   text-slate-950
//                   px-4
//                   disabled:opacity-70
//                 "
//               >
//                 {submitting ? "Adding..." : "Add Player"}
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Confirmation Dialog */}
//       <Dialog open={showDialog} onOpenChange={setShowDialog}>
//         <DialogContent className="bg-slate-900 border-slate-700 text-slate-100">
//           <DialogHeader>
//             <DialogTitle className="text-slate-100">
//               Player Added
//             </DialogTitle>
//           </DialogHeader>
//           <p className="font-medium text-sm text-center py-2 text-slate-200">
//             {welcomeMsg}
//           </p>
//           <DialogFooter>
//             <Button
//               className="bg-emerald-500 hover:bg-emerald-600 text-slate-950"
//               onClick={() => {
//                 setShowDialog(false);
//                 onClose();
//               }}
//             >
//               OK
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }










// ============================== 

"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { fetchMiniLeague } from "@/redux/slices/minileagueSlice";
import { useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export default function MinileagueAddPlayer({ onClose }) {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const ladder_id = searchParams.get("ladder_id");

  const miniLeagueSections = useSelector(
    (state) => state.minileague.data || []
  );
  const [selectedSection, setSelectedSection] = useState("");

  const [profileImage, setProfileImage] = useState(null);
  const [profileFile, setProfileFile] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [rank, setRank] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [welcomeMsg, setWelcomeMsg] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  const APPKEY =
    "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

  useEffect(() => {
    if (ladder_id) {
      dispatch(fetchMiniLeague({ ladder_id }));
    }
  }, [ladder_id, dispatch]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setProfileImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!name || !email || !ladder_id || !selectedSection) {
      setWelcomeMsg("Please fill all required fields including Section.");
      setShowDialog(true);
      return;
    }

    setSubmitting(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("ladder_id", ladder_id);
    formData.append("section", selectedSection);
    if (rank) formData.append("rank", rank);
    if (phone) formData.append("phone", phone);
    if (profileFile) formData.append("file", profileFile);

    try {
      const response = await axios.post(
        "https://ne-games.com/leaderBoard/api/user/minileagueaddbyadmin",
        formData,
        { headers: { APPKEY } }
      );

      if (response.data.status === 200) {
        setWelcomeMsg(`Welcome ${name}! ${response.data.success_message}`);
        setShowDialog(true);

        setLoading(true);
        await dispatch(fetchMiniLeague({ ladder_id }));
        setLoading(false);
      } else {
        setWelcomeMsg("Player already exist !");
        setShowDialog(true);
      }
    } catch (error) {
      setWelcomeMsg(
        "Error: " + (error.response?.data?.message || error.message)
      );
      setShowDialog(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 p-4 w-full max-w-sm">
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-10 w-full rounded-md" />
        <Skeleton className="h-10 w-full rounded-md" />
        <Skeleton className="h-10 w-full rounded-md" />
        <Skeleton className="h-10 w-full rounded-md" />
        <Skeleton className="h-10 w-[40%] rounded-md" />
      </div>
    );
  }

  return (
    <>
      {/* Mobile-friendly container */}
      <div className="relative w-full px-3 sm:px-0">
        <div
          className="
            max-w-sm w-full mx-auto
            rounded-2xl
            border border-white/10
            bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950/80
            shadow-[0_0_40px_rgba(15,23,42,0.8)]
            backdrop-blur-xl
            p-5
            text-slate-100
            max-h-[80vh]
            overflow-auto
            scrollbar-thin
            scrollbar-thumb-slate-700
            scrollbar-track-transparent
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-3 sticky top-0 bg-slate-950/60 backdrop-blur-md pb-2">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                Add Player to Mini League
              </h2>
              <p className="text-xs text-slate-400">
                Fill in the details to place player in ladder.
              </p>
            </div>
            <span className="rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] px-2 py-1 font-medium border border-emerald-500/30">
              Admin
            </span>
          </div>

          {/* Profile Upload */}
          <div className="flex items-center gap-4 pt-1">
            <div className="relative flex-shrink-0">
              <div
                className="
                  h-14 w-14 rounded-full
                  border border-slate-700
                  bg-slate-900/80
                  overflow-hidden
                  shadow-lg
                "
              >
                <Image
                  src={profileImage || "/logo.jpg"}
                  alt="Profile"
                  width={56}
                  height={56}
                  className="h-full w-full object-cover"
                />
              </div>

              <label
                className="
                  absolute -bottom-1 -right-1
                  inline-flex h-6 w-6 items-center justify-center
                  rounded-full border border-slate-700
                  bg-slate-900 text-xs
                  hover:bg-slate-800
                  cursor-pointer
                "
              >
                <span className="text-slate-200">✚</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            <div className="text-xs text-slate-400">
              <p className="font-medium text-slate-300">
                Player avatar (optional)
              </p>
              <p>PNG, JPG up to 2MB.</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-3 pt-3">
            <div className="space-y-1.5">
              <Label className="flex items-center gap-1 text-xs text-slate-300">
                <span className="text-red-500">*</span>
                Name
              </Label>
              <Input
                className="h-10 bg-slate-900/60 border-slate-700/80 focus-visible:ring-slate-500 text-sm placeholder:text-slate-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter player name"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label className="flex items-center gap-1 text-xs text-slate-300">
                <span className="text-red-500">*</span>
                Email
              </Label>
              <Input
                type="email"
                className="h-10 bg-slate-900/60 border-slate-700/80 focus-visible:ring-slate-500 text-sm placeholder:text-slate-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-300">Phone (optional)</Label>
              <Input
                type="tel"
                className="h-10 bg-slate-900/60 border-slate-700/80 focus-visible:ring-slate-500 text-sm placeholder:text-slate-500"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="flex items-center gap-1 text-xs text-slate-300">
                <span className="text-red-500">*</span>
                Section
              </Label>
              <select
                className="
                  w-full h-10
                  rounded-md
                  border border-slate-700/80
                  bg-slate-900/60
                  text-sm text-slate-100
                  px-2.5
                  focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-0
                "
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                required
              >
                <option className="bg-slate-900" value="">
                  Select section
                </option>
                {miniLeagueSections.map((sec, idx) => (
                  <option
                    key={idx}
                    value={sec.section}
                    className="bg-slate-900"
                  >
                    {sec.section}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label className="flex items-center gap-1 text-xs text-slate-300">
                <span className="text-red-500">*</span>
                Ladder Position
              </Label>
              <Input
                type="number"
                className="h-10 bg-slate-900/60 border-slate-700/80 focus-visible:ring-slate-500 text-sm placeholder:text-slate-500"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                placeholder="Enter ladder position"
                required
              />
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span className="text-red-500 text-base leading-none">*</span>
              <span>Required fields</span>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                className="h-9 rounded-md border-slate-700/80 bg-slate-900/60 text-xs text-slate-200 hover:bg-slate-800 hover:text-slate-50"
                type="button"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={submitting}
                className="
                  h-9 rounded-md
                  bg-emerald-500
                  hover:bg-emerald-600
                  text-xs font-semibold
                  text-slate-950
                  px-4
                  disabled:opacity-70
                "
              >
                {submitting ? "Adding..." : "Add Player"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog (mobile responsive) */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent
          className="
            bg-slate-900 border-slate-700 text-slate-100
            w-full max-w-[calc(100%-2rem)] sm:max-w-md
            max-h-[70vh] overflow-auto
          "
        >
          <DialogHeader>
            <DialogTitle className="text-slate-100">
              Player Added
            </DialogTitle>
          </DialogHeader>
          <p className="font-medium text-sm text-center py-2 text-slate-200">
            {welcomeMsg}
          </p>
          <DialogFooter>
            <Button
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 w-full sm:w-auto"
              onClick={() => {
                setShowDialog(false);
                onClose();
              }}
            >
              OK
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

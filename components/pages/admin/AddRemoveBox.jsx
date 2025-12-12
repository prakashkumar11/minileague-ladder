
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
// import RemovePlayerBox from "./RemovePlayerBox";
// import AddPlayer from "./AddPlayer";
// import MovePlayerBox from "./MovePlayerBox";
// import { useSelector } from "react-redux";

// const modalVariants = {
//   hidden: { opacity: 0, scale: 0.98, y: 30 },
//   visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.30, ease: "easeOut" } },
//   exit: { opacity: 0, scale: 0.98, y: 20, transition: { duration: 0.2, ease: "easeIn" } },
// };

// const AddRemoveBox = () => {
//   const [addOpen, setAddOpen] = useState(false);
//   const [removeOpen, setRemoveOpen] = useState(false);
//   const [moveOpen, setMoveOpen] = useState(false);
//   const user = useSelector((state) => state?.user?.user || {});

//   return (
//     <motion.div
//       initial="hidden"
//       animate="visible"
//       variants={modalVariants}
//       className="w-full max-w-lg mx-auto border border-[#232c44] rounded-2xl py-7 px-4 sm:px-8
//                  bg-gradient-to-br from-[#202637] via-[#202031] to-[#232c44]
//                  backdrop-blur-md shadow-2xl space-y-7"
//     >
//       {/* Add */}
//       <div className="flex items-center justify-between gap-4 border-b border-[#2c3149] pb-3">
//         <span className="text-lg font-extrabold text-white tracking-wide">Add</span>
//         <Dialog open={addOpen} onOpenChange={setAddOpen}>
//           <DialogTrigger asChild>
//             <motion.button
//               whileHover={{ scale: 1.09, backgroundColor: "#3bbca7" }}
//               whileTap={{ scale: 0.95 }}
//               className="px-5 py-2 bg-gradient-to-r from-[#32d690] to-[#2cbee3] shadow-lg rounded-full text-sm font-semibold text-white
//                         focus:ring-2 focus:ring-cyan-400 transition-all hover:bg-[#36e5cb]"
//             >
//               Select
//             </motion.button>
//           </DialogTrigger>
//           <AnimatePresence>
//             {addOpen && (
//               <DialogContent className="sm:max-w-md rounded-2xl shadow-2xl bg-gradient-to-br from-[#222a3a] to-[#304367] border border-[#232c44]">
//                 <motion.div
//                   initial="hidden"
//                   animate="visible"
//                   exit="exit"
//                   variants={modalVariants}
//                 >
//                   <DialogTitle className="sr-only">Add Player</DialogTitle>
//                   <AddPlayer onClose={() => setAddOpen(false)} />
//                 </motion.div>
//               </DialogContent>
//             )}
//           </AnimatePresence>
//         </Dialog>
//       </div>
//       {/* Remove */}
//       <div className="flex items-center justify-between gap-4 border-b border-[#2c3149] pb-3">
//         <span className="text-lg font-extrabold text-white tracking-wide">Remove</span>
//         <Dialog open={removeOpen} onOpenChange={setRemoveOpen}>
//           <DialogTrigger asChild>
//             <motion.button
//               whileHover={{ scale: 1.09, backgroundColor: "#d13c74" }}
//               whileTap={{ scale: 0.95 }}
//               className="px-5 py-2 bg-gradient-to-r from-[#e65985] to-[#c76cf7] shadow-lg rounded-full text-sm font-semibold text-white
//                         focus:ring-2 focus:ring-pink-400 transition-all hover:bg-[#d13c74]"
//             >
//               Select
//             </motion.button>
//           </DialogTrigger>
//           <AnimatePresence>
//             {removeOpen && (
//               <DialogContent className="sm:max-w-md rounded-2xl shadow-2xl bg-gradient-to-br from-[#392240] to-[#672f60] border border-[#2c3149]">
//                 <motion.div
//                   initial="hidden"
//                   animate="visible"
//                   exit="exit"
//                   variants={modalVariants}
//                 >
//                   <DialogTitle className="sr-only">Remove Player</DialogTitle>
//                   <RemovePlayerBox onClose={() => setRemoveOpen(false)} />
//                 </motion.div>
//               </DialogContent>
//             )}
//           </AnimatePresence>
//         </Dialog>
//       </div>
//       {/* Move */}
//       <div className="flex items-center justify-between gap-4">
//         <span className="text-lg font-extrabold text-white tracking-wide">Move</span>
//         <Dialog open={moveOpen} onOpenChange={setMoveOpen}>
//           <DialogTrigger asChild>
//             <motion.button
//               whileHover={{ scale: 1.09, backgroundColor: "#ffbb2d" }}
//               whileTap={{ scale: 0.95 }}
//               className="px-5 py-2 bg-gradient-to-r from-[#fbbf24] to-[#f472b6] shadow-lg rounded-full text-sm font-semibold text-white
//                         focus:ring-2 focus:ring-yellow-400 transition-all hover:bg-[#ffbb2d]"
//             >
//               Select
//             </motion.button>
//           </DialogTrigger>
//           <AnimatePresence>
//             {moveOpen && (
//               <DialogContent className="sm:max-w-md rounded-2xl shadow-2xl bg-gradient-to-br from-[#3d2a1e] to-[#332c1e] border border-[#232c44]">
//                 <motion.div
//                   initial="hidden"
//                   animate="visible"
//                   exit="exit"
//                   variants={modalVariants}
//                 >
//                   <DialogTitle className="sr-only">Move Player</DialogTitle>
//                   <MovePlayerBox onCancel={() => setMoveOpen(false)} />
//                 </motion.div>
//               </DialogContent>
//             )}
//           </AnimatePresence>
//         </Dialog>
//       </div>
//     </motion.div>
//   );
// };

// export default AddRemoveBox;
















// =========================== 

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import RemovePlayerBox from "./RemovePlayerBox";
import AddPlayer from "./AddPlayer";
import MovePlayerBox from "./MovePlayerBox";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
  exit: { opacity: 0, scale: 0.98, y: 20, transition: { duration: 0.2, ease: "easeIn" } },
};

const AddRemoveBox = () => {
  const [addOpen, setAddOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);
  const [moveOpen, setMoveOpen] = useState(false);

  const handleDialogClose = (setter) => () => setter(false);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={modalVariants}
      className="w-full max-w-lg mx-auto border border-[#1a1f2b] rounded-2xl py-7 px-4 sm:px-8
                 bg-gradient-to-br from-[#12131a] via-[#1c1c25] to-[#20212d]
                 backdrop-blur-md shadow-2xl space-y-7"
    >
      {/* Add */}
      <div className="flex items-center justify-between gap-4 border-b border-[#2c3149] pb-3">
        <span className="text-lg font-extrabold text-white tracking-wide">Add</span>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#2c7a7b" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setAddOpen(true)}
              className="px-5 py-2 bg-gradient-to-r from-[#2b394f] to-[#1c2b3b] shadow-md rounded-full text-sm font-semibold text-white
                         focus:ring-2 focus:ring-cyan-400 transition-all"
            >
              Select
            </motion.button>
          </DialogTrigger>
          <AnimatePresence>
            {addOpen && (
              <DialogContent className="sm:max-w-md rounded-2xl shadow-2xl bg-gradient-to-br from-[#1a1c25] to-[#1f1f30] border border-[#1a1f2b]">
                <motion.div initial="hidden" animate="visible" exit="exit" variants={modalVariants}>
                  <DialogTitle className="sr-only">Add Player</DialogTitle>
                  <AddPlayer onClose={handleDialogClose(setAddOpen)} />
                </motion.div>
              </DialogContent>
            )}
          </AnimatePresence>
        </Dialog>
      </div>

      {/* Remove */}
      <div className="flex items-center justify-between gap-4 border-b border-[#2c3149] pb-3">
        <span className="text-lg font-extrabold text-white tracking-wide">Remove</span>
        <Dialog open={removeOpen} onOpenChange={setRemoveOpen}>
          <DialogTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#9b2c53" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setRemoveOpen(true)}
              className="px-5 py-2 bg-gradient-to-r from-[#5b1c3c] to-[#8b2e60] shadow-md rounded-full text-sm font-semibold text-white
                         focus:ring-2 focus:ring-pink-400 transition-all"
            >
              Select
            </motion.button>
          </DialogTrigger>
          <AnimatePresence>
            {removeOpen && (
              <DialogContent className="sm:max-w-md rounded-2xl shadow-2xl bg-gradient-to-br from-[#2c1a2a] to-[#42243e] border border-[#2c1a2b]">
                <motion.div initial="hidden" animate="visible" exit="exit" variants={modalVariants}>
                  <DialogTitle className="sr-only">Remove Player</DialogTitle>
                  <RemovePlayerBox onClose={handleDialogClose(setRemoveOpen)} />
                </motion.div>
              </DialogContent>
            )}
          </AnimatePresence>
        </Dialog>
      </div>

      {/* Move */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-lg font-extrabold text-white tracking-wide">Move</span>
        <Dialog open={moveOpen} onOpenChange={setMoveOpen}>
          <DialogTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#d9a72c" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMoveOpen(true)}
              className="px-5 py-2 bg-gradient-to-r from-[#b78b2c] to-[#f4c24d] shadow-md rounded-full text-sm font-semibold text-white
                         focus:ring-2 focus:ring-yellow-400 transition-all"
            >
              Select
            </motion.button>
          </DialogTrigger>
          <AnimatePresence>
            {moveOpen && (
              <DialogContent className="sm:max-w-md rounded-2xl shadow-2xl bg-gradient-to-br from-[#3a2c1f] to-[#322b1e] border border-[#1a1f2b]">
                <motion.div initial="hidden" animate="visible" exit="exit" variants={modalVariants}>
                  <DialogTitle className="sr-only">Move Player</DialogTitle>
                  <MovePlayerBox onCancel={handleDialogClose(setMoveOpen)} />
                </motion.div>
              </DialogContent>
            )}
          </AnimatePresence>
        </Dialog>
      </div>
    </motion.div>
  );
};

export default AddRemoveBox;

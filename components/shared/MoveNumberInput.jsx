// ===================== ==> 28/08/2025

// "use client";

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { ArrowLeft, Check, X } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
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
//   const [showAlert, setShowAlert] = useState(false); // ✅ Alert for invalid rank

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;
//   const ladder_id = user?.ladder_id;

//   const { loading } = useSelector((state) => state?.playerMoving || {});
//   const players =
//     useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];

//   // ✅ Find loser based on the entered rank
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
//       setShowAlert(true);
//       return;
//     }

//     if (!selectedNumber || isNaN(selectedNumber)) {
//       setShowAlert(true);
//       return;
//     }

//     const enteredRank = Number(selectedNumber);

//     if (enteredRank >= currentRank) {
//       // ✅ Show Shadcn AlertDialog instead of toast
//       setShowAlert(true);
//       return;
//     }

//     setShowConfirm(true);
//   };

//   const confirmMove = async () => {
//     try {
//       onClose();
//       setLoading(true);

//       const res = await dispatch(
//         movePlayer({
//           user_id,
//           move_from_user_id: currentId,
//           move_to_rank: Number(selectedNumber),
//           ladder_id,
//         })
//       ).unwrap();

//       await new Promise((resolve) => setTimeout(resolve, 1500));

//       await dispatch(fetchLeaderboard({ ladder_id }));
//       await dispatch(fetchUserActivity({ ladder_id }));

//       setSelectedNumber("");
//     } catch (err) {
//       setShowAlert(true);
//     } finally {
//       setLoading(false);
//       setShowConfirm(false);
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
//     <motion.div layout className="sm:px-8 sm:py-4">
//       <h3 className="mb-3">
//         Enter the rank of the player you just beat{" "}
//         <span className="font-semibold text-purple-600">
//           {selectedNumber || "..."}
//         </span>
//       </h3>

//       <Input
//         value={selectedNumber}
//         readOnly
//         placeholder="Enter Rank"
//         className={`mb-4 text-center font-mono ${
//           isCancelled && !selectedNumber ? "line-through text-gray-400" : ""
//         }`}
//       />

//       <div className="grid grid-cols-3 gap-2 mb-4">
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

//       <div className="flex gap-2">
//         <Button variant="outline" onClick={handleBackspace} className="flex-1">
//           <ArrowLeft className="mr-2 w-4 h-4" /> Backspace
//         </Button>
//         <Button variant="destructive" onClick={handleCancel} className="flex-1">
//           <X className="mr-2 w-4 h-4" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           disabled={loading}
//           className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
//         >
//           {loading ? (
//             "Moving..."
//           ) : (
//             <>
//               <Check className="mr-2 w-4 h-4" /> Move
//             </>
//           )}
//         </Button>
//       </div>

//       {/* Confirm Dialog */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Confirm Move</AlertDialogTitle>
//             <AlertDialogDescription>
//               You are about to move above{" "}
//               <span className="font-semibold text-green-700">
//                 {loserPlayer?.name || "this player"}
//               </span>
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

//       {/* Invalid Rank Alert */}
//       <AlertDialog open={showAlert} onOpenChange={setShowAlert}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Invalid Move</AlertDialogTitle>
//             <AlertDialogDescription>
//               You can only challenge players above you.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel
//               onClick={() => setShowAlert(false)}
//               className="bg-red-100 hover:bg-red-200"
//             >
//               OK
//             </AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </motion.div>
//   );
// };

// export default MoveNumberInput;

// ====================================== => 05-09-2025

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { toast } from "react-toastify";
// import { ArrowLeft, Check, X } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Checkbox } from "@/components/ui/checkbox"; // ✅ Added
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
//   const [resultType, setResultType] = useState(""); // ✅ beat | lost

//   const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

//   // ✅ User info
//   const user = useSelector((state) => state?.user?.user || {});
//   const user_id = user?.id;

//   // ✅ Admin ke liye selectedPlayer se ladder_id, normal user ke liye user.ladder_id
//   const ladder_id =
//     user?.role === "admin" ? selectedPlayer?.ladder_id : user?.ladder_id;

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
//         // ✅ Beat case → leaderboard update + log
//         const res = await dispatch(
//           movePlayer({
//             user_id,
//             move_from_user_id: currentId,
//             move_to_rank: Number(selectedNumber),
//             ladder_id,
//             match_status: "beat",
//           })
//         ).unwrap();

//         await dispatch(fetchLeaderboard({ ladder_id }));
//         await dispatch(fetchUserActivity({ ladder_id }));

//         toast.success(res?.success_message || "✅ Player moved successfully!");
//       } else if (resultType === "lost") {
//         // ✅ Lost case → sirf log save karna (leaderboard untouched)
//         const res = await dispatch(
//           movePlayer({
//             user_id,
//             move_from_user_id: currentId,
//             move_to_rank: Number(selectedNumber), // required hai lost case me bhi
//             ladder_id,
//             match_status: "lost",
//           })
//         ).unwrap();

//         await dispatch(fetchUserActivity({ ladder_id }));

//         toast.info(
//           res?.success_message ||
//             `📌 Marked as Lost vs ${
//               loserPlayer?.name || "player"
//             } (Rank ${selectedNumber})`
//         );
//       }

//       // Reset states
//       setSelectedNumber("");
//       setResultType("");
//     } catch (err) {
//       toast.error(`❌ ${err?.message || "Failed to submit result."}`);
//     } finally {
//       setLoading(false);
//       setShowConfirm(false);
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
//     <motion.div layout className="sm:px-8 sm:py-2 overflow-hidden">
//       <h3 className="mb-3">Enter the rank of the player you challenged and</h3>

//       {/* ✅ Beat / Lost To selection */}
//       <div className="flex items-center gap-4 ">
//         <div className="mb-2">
//           <p className="text-sm font-medium text-black">
//             Please Select First :
//           </p>
//         </div>
//         <div className="flex items-center gap-2 mb-2">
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

//         <div className="flex items-center gap-2 mb-2">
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

//       <Input
//         value={selectedNumber}
//         readOnly
//         placeholder="Enter Rank"
//         className={`mb-4 text-center font-mono ${
//           isCancelled && !selectedNumber ? "line-through text-gray-400" : ""
//         }`}
//       />

//       <div className="grid grid-cols-3 gap-2 mb-4">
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

//       <div className="flex gap-2">
//         <Button variant="outline" onClick={handleBackspace} className="flex-1">
//           <ArrowLeft className="mr-2 w-4 h-4" /> Backspace
//         </Button>
//         <Button variant="destructive" onClick={handleCancel} className="flex-1">
//           <X className="mr-2 w-4 h-4" /> Cancel
//         </Button>
//         <Button
//           onClick={handleEnter}
//           disabled={loading}
//           className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
//         >
//           {loading ? (
//             "Processing..."
//           ) : (
//             <>
//               <Check className="mr-2 w-4 h-4" /> Post Result
//             </>
//           )}
//         </Button>
//       </div>

//       {/* Confirm Dialog */}
//       <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Confirm Result</AlertDialogTitle>
//             <AlertDialogDescription>
//               You selected{" "}
//               <span className="font-semibold text-purple-600">
//                 {resultType === "beat" ? "Beat" : "Lost to"}
//               </span>{" "}
//               player{" "}
//               <span className="font-semibold text-green-700">
//                 {loserPlayer?.name || "this player"}
//               </span>{" "}
//               at rank {selectedNumber}.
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
//     </motion.div>
//   );
// };

// export default MoveNumberInput;

// ============================== => 05-09-2025----------------->1
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { ArrowLeft, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { movePlayer } from "@/redux/slices/playerMovingSlice";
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

const MoveNumberInput = ({
  onClose = () => {},
  currentId = null,
  currentRank = null,
  setLoading,
  selectedPlayer = {}, // ✅ winner
}) => {
  const dispatch = useDispatch();

  const [selectedNumber, setSelectedNumber] = useState("");
  const [isCancelled, setIsCancelled] = useState(false);
  const [localLoading, setLocalLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showError, setShowError] = useState(false); // ✅ Error dialog
  const [resultType, setResultType] = useState(""); // ✅ beat | lost

  const numberButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  // ✅ User info
  const user = useSelector((state) => state?.user?.user || {});
  const user_id = user?.id;

  // ✅ Ladder ID
  const ladder_id =
    user?.role === "admin" ? selectedPlayer?.ladder_id : user?.ladder_id;

  const { loading } = useSelector((state) => state?.playerMoving || {});
  const players =
    useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];

  // ✅ Find opponent
  const loserPlayer =
    players.find((p) => p.rank === Number(selectedNumber)) || null;

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocalLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleNumberClick = (num) => {
    setSelectedNumber((prev) => prev + num);
    setIsCancelled(false);
  };

  const handleBackspace = () => {
    setSelectedNumber((prev) => prev.slice(0, -1));
  };

  const handleCancel = () => {
    onClose();
  };

  const handleEnter = () => {
    if (!user_id || !ladder_id || !currentId) {
      toast.error("Missing user ID, ladder ID, or current player ID.");
      return;
    }

    if (!selectedNumber || isNaN(selectedNumber)) {
      toast.error("Please enter a valid numeric rank.");
      return;
    }

    if (!resultType) {
      toast.error("Please select whether you Beat or Lost to the player.");
      return;
    }

    // ✅ Rule check: bottom players cannot beat top players
    if (resultType === "beat" && Number(currentRank) <= Number(selectedNumber)) {
      setShowError(true);
      return;
    }

    if (resultType === "lost" && Number(currentRank) <= Number(selectedNumber)) {
      setShowError(true);
      return;
    }

    setShowConfirm(true);
  };

  const confirmMove = async () => {
    try {
      onClose();
      setLoading(true);

      if (resultType === "beat") {
        const res = await dispatch(
          movePlayer({
            user_id,
            move_from_user_id: currentId,
            move_to_rank: Number(selectedNumber),
            ladder_id,
            match_status: "beat",
          })
        ).unwrap();

        await dispatch(fetchLeaderboard({ ladder_id }));
        await dispatch(fetchUserActivity({ ladder_id }));

        toast.success(res?.success_message || "✅ Player moved successfully!");
      } else if (resultType === "lost") {
        const res = await dispatch(
          movePlayer({
            user_id,
            move_from_user_id: currentId,
            move_to_rank: Number(selectedNumber),
            ladder_id,
            match_status: "lost",
          })
        ).unwrap();

        await dispatch(fetchUserActivity({ ladder_id }));

        toast.info(
          res?.success_message ||
            `📌 Marked as Lost vs ${
              loserPlayer?.name || "player"
            } (Rank ${selectedNumber})`
        );
      }

      setSelectedNumber("");
      setResultType("");
    } catch (err) {
      toast.error(`❌ ${err?.message || "Failed to submit result."}`);
    } finally {
      setLoading(false);
      setShowConfirm(false);
    }
  };

  // ✅ Loader skeleton
  if (localLoading) {
    return (
      <div className="w-full max-w-md p-6 border rounded-xl bg-white dark:bg-gray-900 shadow-lg space-y-6 animate-in fade-in-50">
        <Skeleton className="h-6 w-2/3 mx-auto rounded-lg" />
        <Skeleton className="h-12 w-full rounded-lg" />
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-lg" />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div />
          <Skeleton className="h-12 w-full rounded-lg" />
          <div />
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-10 flex-1 rounded-lg" />
          <Skeleton className="h-10 flex-1 rounded-lg" />
          <Skeleton className="h-10 flex-1 rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <motion.div layout className="sm:px-8 sm:py-2 overflow-hidden">
      <h3 className="mb-3">Enter the rank of the player you challenged and</h3>

      {/* ✅ Beat / Lost To selection */}
      <div className="flex items-center gap-4 ">
        <div className="mb-2">
          <p className="text-sm font-medium text-black">
            Please Select First :
          </p>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Checkbox
            id="beat"
            checked={resultType === "beat"}
            onCheckedChange={(val) => setResultType(val ? "beat" : "")}
          />
          <label
            htmlFor="beat"
            className="text-sm font-medium leading-none cursor-pointer"
          >
            Beat
          </label>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <Checkbox
            id="lost"
            checked={resultType === "lost"}
            onCheckedChange={(val) => setResultType(val ? "lost" : "")}
          />
          <label
            htmlFor="lost"
            className="text-sm font-medium leading-none cursor-pointer"
          >
            Lost to
          </label>
        </div>
      </div>

      <Input
        value={selectedNumber}
        readOnly
        placeholder="Enter Rank"
        className={`mb-4 text-center font-mono ${
          isCancelled && !selectedNumber ? "line-through text-gray-400" : ""
        }`}
      />

      <div className="grid grid-cols-3 gap-2 mb-4">
        {numberButtons.map((num) => (
          <Button
            key={num}
            variant="outline"
            onClick={() => handleNumberClick(num)}
          >
            {num}
          </Button>
        ))}
      </div>

      <div className="flex gap-2">
        <Button variant="outline" onClick={handleBackspace} className="flex-1">
          <ArrowLeft className="mr-2 w-4 h-4" /> Backspace
        </Button>
        <Button variant="destructive" onClick={handleCancel} className="flex-1">
          <X className="mr-2 w-4 h-4" /> Cancel
        </Button>
        <Button
          onClick={handleEnter}
          disabled={loading}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
        >
          {loading ? (
            "Processing..."
          ) : (
            <>
              <Check className="mr-2 w-4 h-4" /> Post Result
            </>
          )}
        </Button>
      </div>

      {/* ✅ Confirm Dialog */}
      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Result</AlertDialogTitle>
            <AlertDialogDescription>
              You selected{" "}
              <span className="font-semibold text-purple-600">
                {resultType === "beat" ? "Beat" : "Lost to"}
              </span>{" "}
              player{" "}
              <span className="font-semibold text-green-700">
                {loserPlayer?.name || "this player"}
              </span>{" "}
              at rank {selectedNumber}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-red-100 hover:bg-red-200">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmMove}
              className="bg-green-600 hover:bg-green-700"
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/*  Error Dialog */}
      <AlertDialog open={showError} onOpenChange={setShowError}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Not Allowed</AlertDialogTitle>
            <AlertDialogDescription>
              You cannot mark this result as <b>Beat {" "}</b>
              Only players can beat those who are{" "}
              <b>ranked above them.</b>. <br />
              Example: Rank 5 can beat Rank 10 , but Rank 10 cannot beat Rank 5.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={() => setShowError(false)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Okay
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
};

export default MoveNumberInput;

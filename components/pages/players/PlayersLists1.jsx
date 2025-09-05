
// ====================================== 

// "use client";
// import { CardContent } from "@/components/ui/card";
// import Image from "next/image";
// import React, { useEffect, useState } from "react";
// import Logo from "@/public/logo.jpg";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchLeaderboard,
//   setSelectedPlayer,
// } from "@/redux/slices/leaderboardSlice";
// import { EditPlayer } from "./EditPlayer";
// import { Skeleton } from "@/components/ui/skeleton";
// import { motion } from "framer-motion";
// import { fetchUserProfile } from "@/redux/slices/profileSlice";
// import PlayerSearchInput from "./PlayerSearchInput";
// import LadderLinkPanel from "./LadderLinkPanel";
// import { useSearchParams } from "next/navigation";
// import AvailableLabel from "@/components/shared/AvailableLabel";
// import { fetchGradebars } from "@/redux/slices/gradebarSlice";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";

// const PlayersLists1 = () => {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const urlLadderId = searchParams.get("ladder_id");
//   const user = useSelector((state) => state.user?.user);
//   const ladderId = urlLadderId || user?.ladder_id;
//   const { players, selectedPlayer } = useSelector((state) => state.player);
//   const { gradebarDetails } = useSelector((state) => state.gradebar);
//   const profile = useSelector((state) => state.profile?.data);
//   const playerList = players?.[ladderId]?.data || [];
//   const imagePath = players?.[ladderId]?.image_path || "";

//   const [isOpen, setIsOpen] = useState(false);
//   const [moveLoading, setMoveLoading] = useState(false);
//   const [loadingPlayers, setLoadingPlayers] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isProDialogOpen, setIsProDialogOpen] = useState(false);

//   const subscription = user?.subscription;
//   const isSubscribed = subscription === null;

//   // Fetch leaderboard and gradebars when ladderId changes
//   useEffect(() => {
//     if (!ladderId) return;
//     setLoadingPlayers(true);
//     Promise.all([
//       dispatch(fetchLeaderboard({ ladder_id: ladderId })),
//       dispatch(fetchGradebars(ladderId)),
//     ]).finally(() => setLoadingPlayers(false));
//   }, [dispatch, ladderId]);

//   // Fetch profile
//   useEffect(() => {
//     if (user?.id) {
//       dispatch(fetchUserProfile(user.id));
//     }
//   }, [dispatch, user?.id]);

//   // Filter players by search
//   const filteredPlayers = searchQuery
//     ? playerList.filter((player) =>
//         player.name?.toLowerCase().includes(searchQuery.toLowerCase())
//       )
//     : playerList;

//   const uniqueFilteredPlayers = Array.from(
//     new Map(filteredPlayers.map((p) => [p.id, p])).values()
//   );

//   // Generate grades
//   const generateGrades = (players, gradebars = []) => {
//     const chunkSize = 10;
//     return players.reduce((acc, _, i) => {
//       if (i % chunkSize === 0) {
//         const gradeIndex = Math.floor(i / chunkSize);
//         const label =
//           gradebars[gradeIndex]?.gradebar_name ||
//           `GRADE ${String.fromCharCode(65 + gradeIndex)}`;
//         acc.push({
//           label,
//           players: players.slice(i, i + chunkSize),
//         });
//       }
//       return acc;
//     }, []);
//   };

//   return (
//     <div className="p-4 space-y-6 relative">
//       {/* Header: LadderLink + Search */}
//       <div className="flex flex-col gap-3 sm:flex-col md:flex-row md:items-center md:gap-2 md:justify-between">
//         <div className="w-full md:w-auto">
//           {user?.user_type?.toLowerCase()?.trim() === "admin" && ladderId && (
//             <LadderLinkPanel ladderId={ladderId} />
//           )}
//         </div>

//         <div className="w-full md:w-[40%]">
//           {playerList.length > 0 && (
//             <PlayerSearchInput value={searchQuery} onChange={setSearchQuery} />
//           )}
//         </div>
//       </div>

//       {/* Move Loading Overlay */}
//       {moveLoading && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.3 }}
//           className="absolute inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-sm"
//         ></motion.div>
//       )}

//       {/* Loading Skeleton */}
//       {loadingPlayers ? (
//         <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//           {Array.from({ length: 8 }).map((_, i) => (
//             <Skeleton key={i} className="h-24 w-full rounded-md" />
//           ))}
//         </CardContent>
//       ) : (
//         <div className="space-y-8">
//           {generateGrades(uniqueFilteredPlayers, gradebarDetails).map(
//             (grade, gradeIndex) => (
//               <div key={gradeIndex} className="space-y-2">
//                 <div className="flex items-center gap-4 ">
//                   <h2 className=" font-bold bg-orange-500 text-white px-4 py-1 rounded shadow-sm uppercase">
//                     {grade.label}
//                   </h2>
//                   {gradeIndex === 0 && <AvailableLabel />}
//                 </div>

//                 {/* Players Grid */}
//                 <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3">
//                   {grade.players.map((player, index) => {
//                     const isActive = selectedPlayer?.id === player.id;
//                     const canEdit =
//                       user?.user_type === "admin" || user?.id === player.id;

//                     const globalIndex = gradeIndex * 10 + index;
//                     const isAllowed = isSubscribed || globalIndex < 10;

//                     const playerImageUrl = player.image
//                       ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}?t=${Date.now()}`
//                       : Logo;

//                     return (
//                       <motion.div
//                         key={player.id || index}
//                         initial={{ opacity: 0, y: 10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.3, delay: index * 0.03 }}
//                       >
//                         <div
//                           onClick={() => {
//                             if (!isAllowed) {
//                               setIsProDialogOpen(true);
//                               return;
//                             }
//                             if (!canEdit) return;
//                             dispatch(
//                               setSelectedPlayer({
//                                 ...player,
//                                 ladder_id: ladderId,
//                               })
//                             );
//                             setIsOpen(true);
//                           }}
//                           className={`relative flex flex-col gap-2 items-center rounded-md shadow-md py-3 px-4 transition-all
//                             ${
//                               player.player_status === 1
//                                 ? "bg-green-400"
//                                 : isActive
//                                 ? "bg-yellow-300"
//                                 : "bg-blue-100 dark:bg-gray-800"
//                             }
//                             ${
//                               isAllowed && canEdit
//                                 ? "cursor-pointer hover:scale-[1.01]"
//                                 : "cursor-not-allowed opacity-50"
//                             }`}
//                         >
//                           {/* Player Row */}
//                           <div className="flex items-center w-full gap-3">
//                             <p className="text-sm font-bold text-gray-700">
//                               {player.rank}
//                             </p>
//                             <Image
//                               src={playerImageUrl}
//                               className="rounded-full w-12 h-12 object-cover border border-gray-300"
//                               width={48}
//                               height={48}
//                               alt={`Player ${player.name}`}
//                             />
//                             <div className="flex flex-col flex-1 min-w-0">
//                               <p
//                                 className="text-md font-semibold truncate text-gray-900"
//                                 title={player.name}
//                               >
//                                 {player.name}
//                               </p>
//                               <p className="text-sm" title={player.phone}>
//                                 {player.phone}
//                               </p>
//                             </div>
//                           </div>
//                         </div>
//                       </motion.div>
//                     );
//                   })}
//                 </div>
//               </div>
//             )
//           )}
//         </div>
//       )}

//       {/* Edit Player Modal */}
//       {selectedPlayer && (
//         <EditPlayer
//           open={isOpen}
//           onClose={() => {
//             setIsOpen(false);
//             dispatch(setSelectedPlayer(null));
//             if (user?.id) dispatch(fetchUserProfile(user.id));
//             if (ladderId) {
//               dispatch(fetchLeaderboard({ ladder_id: ladderId }));
//               dispatch(fetchGradebars(ladderId));
//             }
//           }}
//           currentId={selectedPlayer?.id}
//           setLoading={setMoveLoading}
//         />
//       )}

//       {/* PRO Dialog */}
//       <Dialog open={isProDialogOpen} onOpenChange={setIsProDialogOpen}>
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle className="">Premium Feature</DialogTitle>
//           </DialogHeader>
//           <p className=" text-gray-600">
//             Please purchase first to unlock the ladder
//           </p>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };
// export default PlayersLists1;











// ==================================

"use client";
import { CardContent } from "@/components/ui/card";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Logo from "@/public/logo.jpg";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchLeaderboard,
  setSelectedPlayer,
} from "@/redux/slices/leaderboardSlice";
import { EditPlayer } from "./EditPlayer";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { fetchUserProfile } from "@/redux/slices/profileSlice";
import PlayerSearchInput from "./PlayerSearchInput";
import LadderLinkPanel from "./LadderLinkPanel";
import { useSearchParams } from "next/navigation";
import AvailableLabel from "@/components/shared/AvailableLabel";
import { fetchGradebars } from "@/redux/slices/gradebarSlice";

const PlayersLists1 = () => {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const urlLadderId = searchParams.get("ladder_id");
  const user = useSelector((state) => state.user?.user);
  const ladderId = urlLadderId || user?.ladder_id;
  const { players, selectedPlayer } = useSelector((state) => state.player);
  const { gradebarDetails } = useSelector((state) => state.gradebar);
  const playerList = players?.[ladderId]?.data || [];
  const [isOpen, setIsOpen] = useState(false);
  const [moveLoading, setMoveLoading] = useState(false);
  const [loadingPlayers, setLoadingPlayers] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [groupSize, setGroupSize] = useState(5);
  const subscription = user?.subscription;
  const isSubscribed = subscription !== null;

  // grade edit states
  const [editingGradeId, setEditingGradeId] = useState(null);
  const [tempGradeName, setTempGradeName] = useState("");
  const [localGradebars, setLocalGradebars] = useState([]);

  // Fetch leaderboard + gradebars
  useEffect(() => {
    if (!ladderId) return;
    setLoadingPlayers(true);
    Promise.all([
      dispatch(fetchLeaderboard({ ladder_id: ladderId })),
      dispatch(fetchGradebars(ladderId)),
    ]).finally(() => setLoadingPlayers(false));
  }, [dispatch, ladderId]);

  // keep local gradebars synced
  useEffect(() => {
    if (gradebarDetails?.length) {
      setLocalGradebars(gradebarDetails);
    }
  }, [gradebarDetails]);

  // fetch profile
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchUserProfile(user.id));
    }
  }, [dispatch, user?.id]);

  // filter players
  const filteredPlayers = searchQuery
    ? playerList.filter((p) =>
        p.name?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : playerList;

  const uniquePlayers = Array.from(
    new Map(filteredPlayers.map((p) => [p.id, p])).values()
  );

  // generate grade sections
  const generateGrades = (players, gradebars = []) => {
    const size = Number(groupSize) || 5;
    return players.reduce((acc, _, i) => {
      if (i % size === 0) {
        const idx = Math.floor(i / size);
        const gradebar = gradebars[idx];
        acc.push({
          label:
            gradebar?.gradebar_name ||
            `GRADE ${String.fromCharCode(65 + idx)}`,
          players: players.slice(i, i + size),
          gradebarId: gradebar?.id || null,
        });
      }
      return acc;
    }, []);
  };

  // start editing
  const handleGradeEdit = (gradebarId, currentName) => {
    setEditingGradeId(gradebarId);
    setTempGradeName(currentName);
  };

  // save grade
  const saveGradeName = async (gradebarId) => {
    if (!tempGradeName.trim() || !gradebarId) {
      setEditingGradeId(null);
      return;
    }

    // ✅ Optimistic update
    setLocalGradebars((prev) =>
      prev.map((g) =>
        g.id === gradebarId ? { ...g, gradebar_name: tempGradeName.trim() } : g
      )
    );
    setEditingGradeId(null);

    try {
      const res = await fetch(
        "https://ne-games.com/leaderBoard/api/user/updateGradebarName",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            appkey:
              "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy",
          },
          body: JSON.stringify({
            gradebar_details_id: Number(gradebarId),
            name: tempGradeName.trim(),
          }),
        }
      );
      const data = await res.json();
      if (data.success || data.status === "success") {
        toast.success("Grade name updated!");
      } else {
        toast.error(data.message || "Failed to update grade name");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="p-4 space-y-6 relative">
      {/* ✅ Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />

      {/* group size */}
      <div className="mb-4 flex items-center gap-2">
        <label htmlFor="groupSize" className="font-semibold">
          Edit Section:
        </label>
        <select
          id="groupSize"
          value={groupSize}
          onChange={(e) => setGroupSize(e.target.value)}
          className="border rounded px-2 py-1"
        >
          {[2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      {/* ladder link + search */}
      <div className="flex flex-col gap-3 sm:flex-col md:flex-row md:items-center md:gap-2 md:justify-between">
        <div>
          {user?.user_type?.toLowerCase() === "admin" && ladderId && (
            <LadderLinkPanel ladderId={ladderId} />
          )}
        </div>
        <div className="w-full md:w-[40%]">
          {playerList.length > 0 && (
            <PlayerSearchInput value={searchQuery} onChange={setSearchQuery} />
          )}
        </div>
      </div>

      {/* overlay */}
      {moveLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-sm"
        />
      )}

      {/* skeleton */}
      {loadingPlayers ? (
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-md" />
          ))}
        </CardContent>
      ) : (
        <div className="space-y-8">
          {generateGrades(uniquePlayers, localGradebars).map((grade, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex items-center gap-4">
                <h2 className="flex items-center gap-2 font-bold bg-orange-500 text-white px-4 py-1 rounded shadow-sm uppercase">
                  {editingGradeId === grade.gradebarId ? (
                    <>
                      <input
                        value={tempGradeName}
                        onChange={(e) => setTempGradeName(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && saveGradeName(grade.gradebarId)
                        }
                        className="text-black px-1 rounded"
                      />
                      <button
                        onClick={() => saveGradeName(grade.gradebarId)}
                        className="text-white bg-green-600 px-2 py-0.5 rounded"
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      {grade.label}
                      {user?.user_type?.toLowerCase() === "admin" &&
                        grade.gradebarId && (
                          <button
                            onClick={() =>
                              handleGradeEdit(grade.gradebarId, grade.label)
                            }
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.232 5.232l3.536 3.536M9 11l6-6 3.536 3.536L12.536 14.536 9 11z"
                              />
                            </svg>
                          </button>
                        )}
                    </>
                  )}
                </h2>
                {idx === 0 && <AvailableLabel />}
              </div>

              {/* players */}
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3">
                {grade.players.map((player, pidx) => {
                  const isActive = selectedPlayer?.id === player.id;
                  const canEdit =
                    user?.user_type === "admin" || user?.id === player.id;
                  const isAllowed = isSubscribed || pidx < 10;
                  const playerImageUrl = player.image
                    ? `https://ne-games.com/leaderBoard/public/admin/clip-one/assets/user/original/${player.image}?t=${Date.now()}`
                    : Logo;

                  return (
                    <motion.div
                      key={player.id || pidx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: pidx * 0.03 }}
                    >
                      <div
                        onClick={() => {
                          if (!isAllowed) {
                            toast.warning(
"Upgrade your subscription to access more players."
                            );
                            return;
                          }
                          if (!canEdit) {
                            toast.warning("You may only tap on your name");
                            return;
                          }
                          dispatch(
                            setSelectedPlayer({
                              ...player,
                              ladder_id: ladderId,
                            })
                          );
                          setIsOpen(true);
                        }}
                        className={`relative flex flex-col gap-2 items-center rounded-md shadow-md py-3 px-4 transition-all
                          ${
                            player.player_status === 1
                              ? "bg-green-400"
                              : isActive
                              ? "bg-yellow-300"
                              : "bg-blue-100 dark:bg-gray-800"
                          }
                          ${
                            isAllowed && canEdit
                              ? "cursor-pointer hover:scale-[1.01]"
                              : "cursor-not-allowed opacity-40 grayscale"
                          }`}
                      >
                        {!isSubscribed ? (
                          pidx < 10 ? (
                            <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                              FREE
                            </span>
                          ) : (
                            <span className="absolute top-2 right-2 bg-gray-600 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                              PRO
                            </span>
                          )
                        ) : null}

                        <div className="flex items-center w-full gap-3">
                          <p className="text-sm font-bold text-gray-700">
                            {player.rank}
                          </p>
                          <Image
                            src={playerImageUrl}
                            className="rounded-full w-12 h-12 object-cover border border-gray-300"
                            width={48}
                            height={48}
                            alt={`Player ${player.name}`}
                          />
                          <div className="flex flex-col flex-1 min-w-0">
                            <p
                              className="text-md font-semibold truncate text-gray-900"
                              title={player.name}
                            >
                              {player.name}
                            </p>
                            <p className="text-sm" title={player.phone}>
                              {player.phone}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* edit modal */}
      {selectedPlayer && (
        <EditPlayer
          open={isOpen}
          onClose={() => {
            setIsOpen(false);
            dispatch(setSelectedPlayer(null));
            if (user?.id) dispatch(fetchUserProfile(user.id));
            if (ladderId) {
              dispatch(fetchLeaderboard({ ladder_id: ladderId }));
              dispatch(fetchGradebars(ladderId));
            }
          }}
          currentId={selectedPlayer?.id}
          setLoading={setMoveLoading}
        />
      )}
    </div>
  );
};

export default PlayersLists1;
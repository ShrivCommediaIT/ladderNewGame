"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import { useDispatch, useSelector } from "react-redux";
import { movePlayer, clearMoveResult } from "@/redux/slices/playerMovingSlice";
import { toast } from "react-toastify";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
import ChallengeNumberInput from "./ChallengeNumberInput";
import MoveNumberInput from "./MoveNumberInput";
import EditPlayerDetails from "./EditPlayerDetails";
import { Skeleton } from "@/components/ui/skeleton";
// import PlayerImage from "./PlayerImage";

import PlayerImage from "./PlayerImage";
import StatusPlayer from "./StatusPlayer";
import PlayerStatsBox from "./PlayerStatsBox";

export const EditPlayer = ({
  open = true,
  onClose = () => {},
  currentId = null,
  setLoading = () => {},
}) => {
  const dispatch = useDispatch();

  const user = useSelector((state) => state?.user?.user || {});
  const ladder_id = user?.ladder_id;

  const players =
    useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];

  const selectedPlayer = players.find(
    (player) => player.id === Number(currentId)
  );

  // const user = useSelector((state) => state?.user?.user || {});
  const user_id = user?.id;
  // const ladder_id = user?.ladder_id;

  const {
    loading,
    error: moveError,
    result,
  } = useSelector((state) => state?.playerMoving) || {};

  const [activeTab, setActiveTab] = useState("move");
  const [challengedPlayer, setChallengedPlayer] = useState("");
  const [showEditSkeleton, setShowEditSkeleton] = useState(false);

  // Refresh leaderboard when modal opens or player changes
  useEffect(() => {
    if (open && ladder_id) {
      dispatch(fetchLeaderboard({ ladder_id }));
    }
  }, [dispatch, ladder_id, open]);

  // Handle move result and error feedback
  useEffect(() => {
    if (result?.success_message) {
      toast.success(result.success_message);
      dispatch(clearMoveResult());
    }
    if (moveError) {
      toast.error(moveError);
      dispatch(clearMoveResult());
    }
  }, [result, moveError, dispatch]);

  // Show skeleton after switching to Edit tab
  useEffect(() => {
    if (activeTab === "edit") {
      setShowEditSkeleton(true);
      const timer = setTimeout(() => {
        setShowEditSkeleton(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [activeTab]);


  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogTitle>
          <VisuallyHidden>Edit Player Modal</VisuallyHidden>
        </DialogTitle>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full bg-white rounded shadow-lg"
        >
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-6 gap-4 bg-pink-200 px-4 rounded-lg">
              <TabsTrigger value="result">Result</TabsTrigger>
              <TabsTrigger value="status">Status</TabsTrigger>
              <TabsTrigger value="edit" disabled={!selectedPlayer}>
                Edit
              </TabsTrigger>
              <TabsTrigger value="load">Upload</TabsTrigger>
              <TabsTrigger value="stats">Stats</TabsTrigger>
              <TabsTrigger value="challenge">Challenge</TabsTrigger>
            </TabsList>

            {/* Move Tab */}
            <TabsContent value="result">
              <MoveNumberInput
                onClose={onClose}
                currentId={currentId}
                currentRank={selectedPlayer?.rank} // ✅ Pass the rank here
                setLoading={setLoading}
                selectedPlayer={selectedPlayer} // ✅ pass selectedPlayer here
              />
            </TabsContent>

            {/* Challenge Tab */}
            <TabsContent value="challenge">
              <h3 className="font-semibold mb-3">Challenge Player</h3>
              <ChallengeNumberInput
                selectedPlayer={selectedPlayer}
                setSelectedPlayer={selectedPlayer}
                challengedPlayer={challengedPlayer}
                setChallengedPlayer={setChallengedPlayer}
                userId={user_id}
              />
            </TabsContent>

            {/* Edit Tab */}
            <TabsContent value="edit">
              <h3 className="font-semibold mb-3">Edit Player</h3>
              {showEditSkeleton ? (
                <div className="space-y-4">
                  <Skeleton className="h-10 w-full rounded-xl" />
                  <Skeleton className="h-10 w-full rounded-xl" />
                  <Skeleton className="h-10 w-full rounded-xl" />
                </div>
              ) : selectedPlayer ? (
                <EditPlayerDetails
                  initialData={selectedPlayer}
                  onClose={onClose}
                />
              ) : (
                <p className="text-sm text-muted">Player not found.</p>
              )}
            </TabsContent>

            {/* Load Tab */}
            <TabsContent value="load">
              <h3 className="font-semibold mb-3">Load Image</h3>
              <PlayerImage userId={selectedPlayer?.id} onClose={onClose} />;
            </TabsContent>

            {/* Status Tab */}
            <TabsContent value="status">
              {/* <h3 className="font-semibold mb-3">Player Status</h3> */}
              <StatusPlayer playerId={selectedPlayer?.id} onClose={onClose} />
            </TabsContent>

            <TabsContent value="stats">
              <PlayerStatsBox
                userId={selectedPlayer?.id}
                ladderId={ladder_id}
              />
            </TabsContent>
          </Tabs>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

// components/shared/EditPlayer.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useDispatch, useSelector } from "react-redux";
import { clearMoveResult } from "@/redux/slices/playerMovingSlice";
import { toast } from "react-toastify";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
import { Skeleton } from "@/components/ui/skeleton";
import PlayerStatsBoxUser from "./PlayerStatsBoxUser";

// children
import ChallengeNumberInput from "./ChallengeNumberInput";
import MoveNumberInput from "./MoveNumberInput";
import EditPlayerDetails from "./EditPlayerDetails";
import PlayerImage from "./PlayerImage";
import StatusPlayer from "./StatusPlayer";

// status/image slices
import { clearStatusMessage } from "@/redux/slices/playerStatusSlice";
import { resetProfileImageState } from "@/redux/slices/profileImageSlice";

export const EditPlayer = ({
  open = true,
  onClose = () => {},
  currentId = null,
  setLoading = () => {},
}) => {
  const dispatch = useDispatch();

  const user = useSelector((state) => state?.user?.user || {});
  const ladder_id = user?.ladder_id;

  // Players from leaderboard store (no local copy -> instant re-render on store update)
  const players =
    useSelector((state) => state.player?.players?.[ladder_id]?.data) || [];

  const selectedPlayer = useMemo(
    () => players.find((p) => p.id === Number(currentId)),
    [players, currentId]
  );

  // ⬇️ Listen to all success/error sources centrally
  const moving = useSelector((s) => s?.playerMoving) || {};
  const status = useSelector((s) => s?.playerStatus) || {};
  const image = useSelector((s) => s?.profileImage) || {};

  const [activeTab, setActiveTab] = useState("move");
  const [challengedPlayer, setChallengedPlayer] = useState("");
  const [showEditSkeleton, setShowEditSkeleton] = useState(false);

  // 1) Ensure latest data on open
  useEffect(() => {
    if (open && ladder_id) {
      dispatch(fetchLeaderboard({ ladder_id }));
    }
  }, [dispatch, ladder_id, open]);

  // 2) Central success/error hub
  useEffect(() => {
    let didSomething = false;

    // MOVE
    if (moving?.result?.success_message) {
      toast.success(moving.result.success_message);
      didSomething = true;
      dispatch(clearMoveResult());
    }
    if (moving?.error) {
      toast.error(moving.error);
      dispatch(clearMoveResult());
    }

    // STATUS
    if (status?.successMessage) {
      // toast.success(status.successMessage);
      didSomething = true;
      dispatch(clearStatusMessage());
    }
    if (status?.error) {
      toast.error(status.error);
      dispatch(clearStatusMessage());
    }

    // IMAGE
    if (image?.success) {
      toast.success("Profile image updated!");
      didSomething = true;
      dispatch(resetProfileImageState());
    }
    if (image?.error) {
      toast.error(image.error);
      dispatch(resetProfileImageState());
    }

    // Refresh only once if any of the above happened
    if (didSomething && ladder_id) {
      dispatch(fetchLeaderboard({ ladder_id }));
    }
  }, [moving, status, image, dispatch, ladder_id]);

  // 3) Skeleton only for Edit tab UX
  useEffect(() => {
    if (activeTab === "edit") {
      setShowEditSkeleton(true);
      const t = setTimeout(() => setShowEditSkeleton(false), 800);
      return () => clearTimeout(t);
    }
  }, [activeTab]);

  // 4) Child "onSuccess" -> lightweight guard to refresh (optimistic)
  const handleChildSuccess = () => {
    if (ladder_id) dispatch(fetchLeaderboard({ ladder_id }));
  };

  // stats data
  const playersData = [
    { id: 1, name: "John cena", gamesPlayed: 10, gamesWon: 7, gamesLost: 3 },
  ];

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
            <TabsList className="grid grid-cols-6 gap-2 px-4 bg-pink-200 rounded-lg">
              <TabsTrigger value="move">Result</TabsTrigger>
              <TabsTrigger value="status">Status</TabsTrigger>
              <TabsTrigger value="edit" disabled={!selectedPlayer}>
                Edit
              </TabsTrigger>
              <TabsTrigger value="load">Upload</TabsTrigger>
              <TabsTrigger value="stats">Stats</TabsTrigger>
              <TabsTrigger value="challenge">Challenge</TabsTrigger>
            </TabsList>

            {/* Move */}
            <TabsContent value="move">
              <MoveNumberInput
                onClose={onClose}
                currentId={currentId}
                currentRank={selectedPlayer?.rank}
                setLoading={setLoading}
                selectedPlayer={selectedPlayer}
              />
            </TabsContent>

            {/* Challenge */}
            <TabsContent value="challenge">
              <h3 className="font-semibold mb-3">Challenge Player</h3>
              <ChallengeNumberInput
                selectedPlayer={selectedPlayer}
                setSelectedPlayer={selectedPlayer}
                challengedPlayer={challengedPlayer}
                setChallengedPlayer={setChallengedPlayer}
                userId={user?.id}
                // Agar iske andar API hai to uske success pe onSuccess call zaroor karo
                onSuccess={handleChildSuccess}
              />
            </TabsContent>

            {/* Edit */}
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
                  onSuccess={handleChildSuccess}
                />
              ) : (
                <p className="text-sm text-muted">Player not found.</p>
              )}
            </TabsContent>

            {/* Upload */}
            <TabsContent value="load">
              <h3 className="font-semibold mb-3">Load Image</h3>
              <PlayerImage
                userId={selectedPlayer?.id}
                onSuccess={handleChildSuccess}
                onClose={onClose}
              />
            </TabsContent>

            {/* Status */}
            <TabsContent value="status">
              <StatusPlayer
                playerId={selectedPlayer?.id}
                onSuccess={handleChildSuccess}
                onClose={onClose}
              />
            </TabsContent>

            <TabsContent value="stats">
              <PlayerStatsBoxUser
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

export default EditPlayer;

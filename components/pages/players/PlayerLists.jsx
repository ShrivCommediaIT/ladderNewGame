// =============== ==> responsive here

"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import PlayersLists1 from "./PlayersLists1";
import ActivityLog from "./ActivityList";
import PlayerHeading from "./PlayerHeading";
import LeaderBoard from "./LeaderBoard";
import UserDetails from "@/components/shared/UserDetails";
import { fetchUserActivity } from "@/redux/slices/activitySlice";
import { fetchLeaderboard } from "@/redux/slices/leaderboardSlice";
import LadderRulesCard from "./LadderRulesCard";
import AdminButton from "../admin/AdminButton";
import Info from "@/components/shared/Info";
import AdminEditPhone from "@/components/shared/AdminEditPhone";

export const PlayerLists = () => {
  const dispatch = useDispatch();
  const ladder = useSelector((state) => state.activity?.data?.data);
  const ladderId = useSelector((state) => state.user.user?.ladder_id);

  const [loadingPlayers, setLoadingPlayers] = useState(true);
  const [loadingActivity, setLoadingActivity] = useState(true);

  const globalLoading = loadingPlayers || loadingActivity;

  useEffect(() => {
    const fetchData = async () => {
      if (!ladderId) return;

      setLoadingPlayers(true);
      await dispatch(fetchLeaderboard({ ladder_id: ladderId }));
      setLoadingPlayers(false);

      setLoadingActivity(true);
      await dispatch(fetchUserActivity({ ladder_id: ladderId }));
      setLoadingActivity(false);
    };

    fetchData();
  }, [dispatch, ladderId]);

  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    const hasSeenInfo = localStorage.getItem("adminInfoShown");

    if (!hasSeenInfo) {
      setShowInfo(true);
      localStorage.setItem("adminInfoShown", "true");
    }
  }, []);

  return (
    <div className="bg-gradient-to-br  from-purple-300 via-pink-200 to-indigo-400 min-h-screen">
      {/* 🔹 Sticky Header */}

      <div className="sm:flex justify-between sticky top-0 z-50 backdrop-blur-md px-4 py-4">
        <div className="">
          <div className="flex-1 min-w-0 ">
            <PlayerHeading />
          </div>
        </div>

        <div className="flex-shrink-0">
          <UserDetails />
        </div>
      </div>

      {/* 🔹 Main Section */}
      <div className="flex flex-col lg:flex-row gap-6 ">
        {/* 🔹 Left/Main Column */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {/* 👉 Mobile only → Admin Controls above players list */}
          <div className="flex flex-col gap-4 lg:hidden">
            <AdminEditPhone />
            <AdminButton />
            <LadderRulesCard />
          </div>

          {/* Players list */}
          <PlayersLists1 />
          {/* 👉 ActivityLog sirf mobile view */}
          <div className="lg:hidden ">
            <ActivityLog ladderId={ladder?.ladder_id} />
          </div>
        </div>

        {/* 🔹 Sidebar → visible only on lg+ screens */}
        <div className="hidden lg:flex lg:w-[600px] flex-col gap-4 flex-shrink-0">
          <AdminEditPhone />
          <AdminButton />

          <LadderRulesCard />
          <ActivityLog ladderId={ladder?.ladder_id} />
        </div>
      </div>

      {/* 🔹 LeaderBoard - Always full width */}
      <div className="px-4 mt-6 w-full overflow-x-auto">
        <LeaderBoard />
      </div>

      {/* 🔹 Loader for global state */}
      {globalLoading && (
        <div className="px-4 py-6 flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-purple-600 border-solid" />
        </div>
      )}
    </div>
  );
};

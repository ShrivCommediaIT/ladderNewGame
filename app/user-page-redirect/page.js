
// ===================== ==>

  "use client";

import { ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import { useState } from "react";

import ActivityLog from "@/components/pages/players/ActivityList";
import UserRules from "@/components/pages/players/UserRules";
import UserHeading from "@/components/pages/users/UserHeading";
import UserDetails from "@/components/shared/UserDetails";
import ContactAdmin from "@/components/shared/ContactAdmin";
import PlayersList from "@/components/pages/users/PlayersList";
import Info from "@/components/shared/Info";
import InfoBar from "@/components/pages/users/InfoBar";
import { Button } from "@/components/ui/button";

export default function UserPageRedirectRouter() {
  const ladderId = useSelector((state) => state.user?.user?.ladder_id);
  const [isLadderView, setIsLadderView] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-300 via-pink-200 to-indigo-400">
      {/* 🔹 Sticky Header with Blur */}
      <div className="sticky top-0 z-50 backdrop-blur-md  ">
        <div className="px-4 py-4 space-y-2">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            {/* Left Section → UserHeading */}
            <div className="flex-1 w-full">
              <UserHeading />
            </div>

            {/* Middle Section (Info) */}
            <div className="w-full md:w-auto flex justify-center md:justify-center">
              <Info />
            </div>

            {/* Right Section (User details) */}
            <div className="w-full md:w-auto flex justify-center md:justify-end">
              <UserDetails />
            </div>
          </div>

          
        </div>
      </div>

      

      {/* InfoBar + Toggle */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-4 gap-3">
            <InfoBar />
            <div className="w-full md:w-auto flex justify-end">
              <Button
                variant="outline"
                onClick={() => setIsLadderView(!isLadderView)}
                className="bg-red-500 px-4 py-5 rounded-none text-white hover:bg-red-600 hover:text-white cursor-pointer w-full md:w-auto"
              >
                Ladder View: {isLadderView ? "ON" : "OFF"}
              </Button>
            </div>
          </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row px-4 gap-6 mt-6">
        {/* ✅ Players List */}
        <div className={`flex-1 w-full ${isLadderView ? "lg:col-span-2" : ""}`}>
          {/* Desktop (lg+) → Always show */}
          <div className="hidden lg:block">
            {ladderId ? (
              <PlayersList ladderId={ladderId} />
            ) : (
              <p className="text-red-600 font-medium">
                No Ladder ID found. Please contact admin.
              </p>
            )}
          </div>

          {/* Mobile & Tablet → Show only if ON */}
          {isLadderView && (
            <div className="block lg:hidden">
              {ladderId ? (
                <PlayersList ladderId={ladderId} />
              ) : (
                <p className="text-red-600 font-medium">
                  No Ladder ID found. Please contact admin.
                </p>
              )}
            </div>
          )}
        </div>

        {/* ✅ Sidebar (desktop right side, mobile below PlayersList) */}
        {!isLadderView && (
          <>
            {/* Desktop sidebar */}
            <div className="hidden lg:flex flex-col w-[380px] xl:w-[500px] gap-6">
              <ContactAdmin />
              <UserRules />
              <ActivityLog />
            </div>

            {/* Mobile/Tablet sidebar */}
            <div className="flex flex-col gap-6 lg:hidden mt-4">
              <ContactAdmin />
              <UserRules />
              <ActivityLog />
            </div>
          </>
        )}
      </div>

      <ToastContainer />
    </div>
  );
}

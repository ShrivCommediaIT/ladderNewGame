

"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const InfoNotes = () => {
  const router = useRouter();

  return (
    <div
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('./bgHome.png')" }}
    >
      {/* Overlay for fade effect */}
      <div className="absolute inset-0 bg-white/70"></div>

      {/* Content Layer */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12 text-justify">
        {/* Back Button */}
        <div className="mb-4 sm:mb-6">
          <Button
            variant="outline"
            size="sm"
            className="sm:size-default cursor-pointer"
            onClick={() => router.back()}
          >
            ← Back
          </Button>
        </div>

        {/* Heading */}
        <h2 className="text-center text-lg sm:text-xl md:text-2xl font-extrabold text-pink-900 tracking-tight leading-snug">
          INFO FOR FIRST TIME USERS
        </h2>

        {/* Main Info Box */}
        <div className="font-medium mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          <ol className="space-y-2 sm:space-y-3 list-decimal list-inside">
            <li>Register to this ladder by clicking on the top right registration link.</li>
            <li>
              Complete registration making sure that the email address you use is that
              registered with the club admin. If you use a different one, you will not
              access the ladder.
            </li>
            <li>
              Then <span className="font-semibold">login</span> to the ladder.
            </li>
            <li>
              When logged in, you will be able to move your icon, edit your details and
              status, upload your avatar, access your player stats and challenge opponents
              via WhatsApp. You will not be able to move any other players.
            </li>
          </ol>

          {/* Nested List */}
          <ul className="space-y-2 sm:space-y-3 mt-4 sm:mt-6">
            <li>
              <span className="bg-yellow-300 px-2 py-1 rounded text-sm sm:text-base">
                USE MOVE
              </span>{" "}
              – after beating a player higher ranked than you, just put his rank number
              into the box and click on “MOVE”. This updates the ladder in real time. A
              confirmation of this result is automatically emailed to your vanquished
              opponent.
            </li>
            <li>
              <span className="bg-yellow-300 px-2 py-1 rounded text-sm sm:text-base">
                USE STATUS
              </span>{" "}
              – choose between “available” and “unavailable”. This is designed to inform
              all players of any long-term unavailability such as injury, holidays,
              working away or sickness.
            </li>
            <li>
              <span className="bg-yellow-300 px-2 py-1 rounded text-sm sm:text-base">
                USE EDIT
              </span>{" "}
              – update your details at any time (name and/or phone number).
            </li>
            <li>
              <span className="bg-yellow-300 px-2 py-1 rounded text-sm sm:text-base">
                USE UPLOAD
              </span>{" "}
              – upload your avatar. Please do so as it personalises the ladder, makes it
              visually attractive, and gives a sense of community.
            </li>
            <li>
              <span className="bg-yellow-300 px-2 py-1 rounded text-sm sm:text-base">
                USE STATS
              </span>{" "}
              – access your player stats – percentage performance actual and ranked.
            </li>
            <li>
              <span className="bg-yellow-300 px-2 py-1 rounded text-sm sm:text-base">
                USE CHALLENGE
              </span>{" "}
              – organise your ladder matches; it links directly to WhatsApp.
            </li>
          </ul>

          {/* Extra Notes */}
          <div className="space-y-2 sm:space-y-3">
            <p>
              <span className="bg-yellow-300 px-2 py-1 rounded text-sm sm:text-base">
                RULES
              </span>{" "}
              – check the RULES OF CHALLENGING as that limits who you are allowed to
              challenge.
            </p>
            <p>
              <span className="bg-yellow-300 px-2 py-1 rounded text-sm sm:text-base">
                ACTIVITY
              </span>{" "}
              – all results are listed for your information and transparency.
            </p>
            <p>
              <span className="bg-yellow-300 px-2 py-1 rounded text-sm sm:text-base">
                ADMIN
              </span>{" "}
              – any issues, contact admin.
            </p>
          </div>

          {/* Closing Line */}
          <p className="text-center text-pink-900 text-base sm:text-lg mt-4">
            😊{" "}
            <span className="underline decoration-pink-600 decoration-2">
              It's your ladder – look after it and enjoy
            </span>{" "}
            😊
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoNotes;

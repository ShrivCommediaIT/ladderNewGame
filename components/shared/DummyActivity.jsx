"use client";

import { ArrowDown, ArrowUp, Settings2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const activities = [
  {
    text: "Congratulations - Aman Verma beat Simran Kaur to become club ranked number 2 (Admin)",
    type: "up",
  },
  {
    text: "Congratulations - Arjun Mehra beat Neha Joshi to become club ranked number 7 (Admin)",
    type: "down",
  },
  {
    text: "Congratulations - Maya beat Arjun Mehra to become club ranked number 1 (Admin)",
    type: "up",
  },
];

export default function DummyActivity() {
  return (
    <div className="bg-gradient-to-br mt-4 from-pink-200 via-purple-200 to-indigo-200 rounded-xl p-4 w-full max-w-xl shadow-md">
      <div className="flex items-center gap-2 justify-center mb-4">
        <Settings2 className="text-purple-700" />
        <h2 className="text-xl font-bold text-purple-800">ACTIVITY</h2>
      </div>

      <div className="space-y-3">
        {activities.map((activity, index) => (
          <Card key={index} className=" rounded-lg bg-pink-100">
            <CardContent className="flex items-start gap-2 py-4">
              {activity.type === "up" ? (
                <ArrowUp className="text-green-500 mt-1" size={40} />
              ) : (
                <ArrowDown className="text-red-500 mt-1" size={40} />
              )}
              <p className="text-sm text-gray-800">{activity.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

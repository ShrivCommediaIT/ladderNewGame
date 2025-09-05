
// ==============
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import EditPlayer from "./EditPlayer";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

const players = [
  { id: 1, name: "Nick Bondin", phone: "07453 098234", rank: 1, email: "nickbondcoaching@sky.com" },
  { id: 2, name: "Mark Amblergo", phone: "07453 098247", rank: 2, email: "mark.ambler@sky.com" },
  { id: 3, name: "John Plowmannite", phone: "07453 098237", rank: 3, email: "john.plowman@gmail.com" },
  { id: 4, name: "Bernard Hugs", phone: "07453 098263", rank: 4, email: "airedaleaot@gmail.com" },
  { id: 5, name: "Chris Derhgo", phone: "07453 098583", rank: 5, email: "c.derham@sky.net" },
  { id: 6, name: "Ian Prestige", phone: "07453 098638", rank: 6, email: "ianprescott@hotmail.co.uk" },
  { id: 7, name: "Paul Malt", phone: "07453 098893", rank: 7, email: "p.malthouse@hotmail.com" },
  { id: 8, name: "Richard Dobgrin", phone: "07453 098473", rank: 8, email: "dodger65@nhs.com" },
  { id: 9, name: "Sean Flemmers", phone: "07453 098491", rank: 9, email: "sean.t.f@hotmail.com" },
  { id: 10, name: "Peter Belltouch", phone: "07453 098735", rank: 10, email: "peter_bellwood@hotmail.co.uk" },
  { id: 11, name: "Peter Herrman", phone: "07453 098638", rank: 11, email: "pjherring@aol.com" },
  { id: 12, name: "Raj Achibald", phone: "07453 092636", rank: 12, email: "anupamarajgopal@hotmail.com" },
  { id: 13, name: "Stuart Walkma", phone: "07453 092649", rank: 13, email: "stuartwalk19@btinternet.co.uk" },
  { id: 14, name: "Chris Wilco", phone: "07453 091114", rank: 14, email: "christopherwilcox001@sky.com" },
  { id: 15, name: "Rishi Sumting", phone: "07453 092487", rank: 15, email: "rishisumra@sky.com" },
  { id: 16, name: "Chris Igoter", phone: "07453 092195", rank: 16, email: "c.igoe@hotmail.com" },
  { id: 17, name: "Stephen Collins", phone: "07453 095171", rank: 17, email: "Stephen-collinson@sky.com" },
  { id: 18, name: "Frederick Harris", phone: "07453 095188", rank: 18, email: "fsharrison@btinternet.co.uk" },
  { id: 19, name: "Joe Bloggs", phone: "07453 095149", rank: 19, email: "joebloggs@gmail.com" },
  { id: 20, name: "John Bicklerman", phone: "07453 098974", rank: 20, email: "jm_bickley@btinternet.co.uk" },
  { id: 21, name: "Ed Lonewin", phone: "07453 095412", rank: 21, email: "elong349@sky.com" },
  { id: 22, name: "Mark Davidson", phone: "07453 099515", rank: 22, email: "mewdavies@gmail.com" },
  { id: 23, name: "Steven Davidly", phone: "07453 098457", rank: 23, email: "steven.davies06@gmail.com" },
  { id: 24, name: "Stephen Pierce", phone: "07453 095847", rank: 24, email: "peei@aol.com" },
  { id: 25, name: "Geoff Leghorn", phone: "07453 094729", rank: 25, email: "geoff_leigh@sky.com" },
];

export default function DummyPlayerList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [editingPlayerId, setEditingPlayerId] = useState(null);
  const [alertOpen, setAlertOpen] = useState(false);

  const filteredPlayers = players
    .filter((player) => player.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => a.rank - b.rank);

  const handleCardClick = (player) => {
    if (player.name === "Joe Bloggs") {
      setEditingPlayerId(player.id);
    } else {
      setAlertOpen(true); // ⚠️ Show Shadcn alert dialog
    }
  };

  // Automatic grading (10 players per grade)
  const grades = [];
  for (let i = 0; i < filteredPlayers.length; i += 10) {
    grades.push(filteredPlayers.slice(i, i + 10));
  }

  const renderPlayers = (list) =>
    list.map((player) => (
      <div
        key={player.id}
        onClick={() => handleCardClick(player)}
        className={`flex px-8 py-4 sm:p-4 sm:flex-row items-center sm:items-start gap-4 rounded-lg shadow-md transition-transform duration-200 hover:scale-[1.02] cursor-pointer
        ${player.name === "Joe Bloggs" ? "bg-yellow-400" : "bg-green-400"}`}
      >
        <div className="flex items-center justify-center gap-4 font-semibold">
          <p>{player.rank}</p>
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
            <img
              src={`https://i.pravatar.cc/150?u=${player.id}`}
              alt={player.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900 truncate">{player.name}</p>
          <p className="text-gray-700 text-sm truncate">{player.phone}</p>
        </div>
      </div>
    ));

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="w-full sm:w-1/2">
        <Input
          placeholder="Search player by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white"
        />
      </div>

      {grades.map((gradePlayers, index) => (
        <div key={index} className="mt-6">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge className="bg-orange-500 rounded-md py-2 px-4 text-md font-semibold">
              GRADE {String.fromCharCode(65 + index)}
            </Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {renderPlayers(gradePlayers)}
          </div>
        </div>
      ))}

      {/* Edit Player Modal */}
      {editingPlayerId && (
        <EditPlayer
          open={true}
          currentId={editingPlayerId}
          onClose={() => setEditingPlayerId(null)}
        />
      )}

      {/* Shadcn AlertDialog */}
      <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Action Not Allowed</AlertDialogTitle>
            <AlertDialogDescription>
              You can only click on Joe Bloggs!
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogAction className="w-36" onClick={() => setAlertOpen(false)}>
            Okay
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

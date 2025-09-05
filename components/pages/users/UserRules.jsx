// "use client";

// import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";


// const UserRules = () => {
//   const [isEditing, setIsEditing] = useState(false);

//   const [title, setTitle] = useState("Welcome to Your Club Ladder");
//   const [content, setContent] = useState(
//     "It is designed to be run by the players for the players who can move their rankings after a win to a player above them, get challenge info and edit their details.\n\nLook after it and enjoy!"
//   );

//   const [tempTitle, setTempTitle] = useState(title);
//   const [tempContent, setTempContent] = useState(content);

//   const handleSave = () => {
//     setTitle(tempTitle);
//     setContent(tempContent);
//     setIsEditing(false);
//   };

//   const handleCancel = () => {
//     setTempTitle(title);
//     setTempContent(content);
//     setIsEditing(false);
//   };

//   return (
//     <div className="space-y-4 w-full max-w-xl">
//       {isEditing ? (
//         <div className="space-y-3">
//           <Input
//             className="text-2xl font-bold text-blue-900"
//             value={tempTitle}
//             onChange={(e) => setTempTitle(e.target.value)}
//           />
//           <Textarea
//             className="w-full"
//             rows={6}
//             value={tempContent}
//             onChange={(e) => setTempContent(e.target.value)}
//           />
//           <div className="flex justify-end gap-2 px-8">
//             <Button onClick={handleSave} className="mt-3 bg-blue-600 cursor-pointer px-8 rounded-none font-semibold hover:bg-blue-700">Save</Button>
//             <Button variant="secondary" onClick={handleCancel} className="mt-3 bg-red-100 cursor-pointer px-8 rounded-none font-semibold hover:bg-red-200">
//               Cancel
//             </Button>
//           </div>
//         </div>
//       ) : (
//         <div>
//           <div className="bg-cyan-200 text-blue-900 text-2xl font-bold px-2 py-1 rounded">
//             {title}
//           </div>
//           <p className="mt-2 text-lg font-normal whitespace-pre-line">
//             {content}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserRules;






// ============================ ==>


//   "use client";

// import React, { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { useSelector } from "react-redux";

// const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

// const UserRules = () => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const ladderId = useSelector((state)=> state.user?.user)
//   console.log("Hello user rule section : ", ladderId)

//   // actual data from API
//   const [rules, setRules] = useState({ title: "", content: "" });

//   // temporary for editing
//   const [tempTitle, setTempTitle] = useState("");
//   const [tempContent, setTempContent] = useState("");

//   // fetch rules on mount or ladder change
//   useEffect(() => {
//     const fetchRules = async () => {
//       setLoading(true);
//       try {
//         const res = await axios.get(
//           `https://ne-games.com/leaderBoard/api/user/getRulesSuggestion?ladder_id=${ladderId}`,
//           { headers: { APPKEY } }
//         );

//         console.log("Get ladder rules details : ", res.data)

//         if (res.data.status === 200 && Array.isArray(res.data.data)) {
//           const firstRule = res.data.data[0] || { title: "", content: "" };
//           setRules(firstRule);
//           setTempTitle(firstRule.title || "");
//           setTempContent(firstRule.content || "");
//         } else {
//           toast.error("No rules found");
//         }
//       } catch (error) {
//         console.error("Error fetching rules:", error);
//         toast.error("Failed to load rules");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (ladderId) {
//       fetchRules();
//     }
//   }, [ladderId]);

//   const handleSave = () => {
//     setRules({ title: tempTitle, content: tempContent });
//     setIsEditing(false);
//     toast.success("Rules updated locally!");
//     // ⚡️ Optional: Yaha tum POST API laga sakte ho agar backend me save karna hai
//   };

//   const handleCancel = () => {
//     setTempTitle(rules.title);
//     setTempContent(rules.rules);
//     setIsEditing(false);
//   };

//   if (loading) {
//     return <p className="text-gray-600">Loading rules...</p>;
//   }

//   return (
//     <div className="space-y-4 w-full max-w-xl">
//       {isEditing ? (
//         <div className="space-y-3">
//           <Input
//             className="text-2xl font-bold text-blue-900"
//             value={tempTitle}
//             onChange={(e) => setTempTitle(e.target.value)}
//           />
//           <Textarea
//             className="w-full"
//             rows={6}
//             value={tempContent}
//             onChange={(e) => setTempContent(e.target.value)}
//           />
//           <div className="flex justify-end gap-2 px-8">
//             <Button
//               onClick={handleSave}
//               className="mt-3 bg-blue-600 cursor-pointer px-8 rounded-none font-semibold hover:bg-blue-700"
//             >
//               Save
//             </Button>
//             <Button
//               variant="secondary"
//               onClick={handleCancel}
//               className="mt-3 bg-red-100 cursor-pointer px-8 rounded-none font-semibold hover:bg-red-200"
//             >
//               Cancel
//             </Button>
//           </div>
//         </div>
//       ) : (
//         <div>
//           <div className="bg-cyan-200 text-blue-900 text-2xl font-bold px-2 py-1 rounded flex justify-between items-center">
//             <span>{rules.title || "No Title"}</span>
//             <Button
//               size="sm"
//               onClick={() => setIsEditing(true)}
//               className="bg-blue-500 text-white hover:bg-blue-600"
//             >
//               Edit
//             </Button>
//           </div>
//           <p className="mt-2 text-lg font-normal whitespace-pre-line">
//             {rules.content || "No content available."}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserRules;



import React from 'react'

const UserRules = () => {
  return (
    <div>UserRules</div>
  )
}

export default UserRules




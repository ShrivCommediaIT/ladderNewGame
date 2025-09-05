
// // ================== ==>
// "use client"
// import React, { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { useSelector } from "react-redux";

// const APPKEY =
//   "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

// const UserRules = () => {
//   const [isEditingIndex, setIsEditingIndex] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const ladderId = useSelector((state) => state.user?.user?.ladder_id);
//   const userType = useSelector((state) => state.user?.user?.user_type); // admin / user

//   const [rules, setRules] = useState([]);
//   const [tempTitle, setTempTitle] = useState("");
//   const [tempContent, setTempContent] = useState("");

//   // fetch rules
//   useEffect(() => {
//     const fetchRules = async () => {
//       setLoading(true);
//       try {
//         const res = await axios.get(
//           `https://ne-games.com/leaderBoard/api/user/getRulesSuggestion?ladder_id=${ladderId}`,
//           { headers: { APPKEY } }
//         );

//         if (res.data.status === 200 && Array.isArray(res.data.data)) {
//           setRules(res.data.data);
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

//     if (ladderId) fetchRules();
//   }, [ladderId]);

//   const handleEdit = (index) => {
//     setIsEditingIndex(index);
//     setTempTitle(rules[index].title || "");
//     setTempContent(rules[index].content || "");
//   };

//   const handleSave = (index) => {
//     const updatedRules = [...rules];
//     updatedRules[index] = { ...updatedRules[index], title: tempTitle, content: tempContent };
//     setRules(updatedRules);
//     setIsEditingIndex(null);
//     toast.success("Rule updated locally!");
//   };

//   const handleCancel = () => {
//     setIsEditingIndex(null);
//   };

//   if (loading) return <p className="text-gray-600">Loading rules...</p>;

//   return (
//     <div className="space-y-6 w-full px-4 sm:px-6 md:px-8 max-w-full">
//       {rules.map((rule, index) => (
//         <div key={index} className="space-y-2 w-full">
//           {isEditingIndex === index && userType === "admin" ? (
//             <div className="space-y-3 w-full">
//               <Input
//                 className="text-xl sm:text-2xl font-bold text-blue-900 w-full"
//                 value={tempTitle}
//                 onChange={(e) => setTempTitle(e.target.value)}
//               />
//               <Textarea
//                 className="w-full"
//                 rows={4}
//                 value={tempContent}
//                 onChange={(e) => setTempContent(e.target.value)}
//               />
//               <div className="flex flex-col sm:flex-row justify-end gap-2 w-full">
//                 <Button
//                   onClick={() => handleSave(index)}
//                   className="mt-2 sm:mt-0 bg-blue-600 cursor-pointer px-6 sm:px-8 rounded font-semibold hover:bg-blue-700 w-full sm:w-auto"
//                 >
//                   Save
//                 </Button>
//                 <Button
//                   variant="secondary"
//                   onClick={handleCancel}
//                   className="mt-2 sm:mt-0 bg-red-100 cursor-pointer px-6 sm:px-8 rounded font-semibold hover:bg-red-200 w-full sm:w-auto"
//                 >
//                   Cancel
//                 </Button>
//               </div>
//             </div>
//           ) : (
//             <div className="w-full">
//               <div className="bg-cyan-200 text-blue-900 text-xl sm:text-2xl font-bold px-2 py-2 rounded flex justify-between items-center flex-wrap">
//                 <span className="break-words">{rule.title || "No Title"}</span>
//                 {userType === "admin" && (
//                   <Button
//                     size="sm"
//                     onClick={() => handleEdit(index)}
//                     className="mt-2 sm:mt-0 bg-blue-500 text-white hover:bg-blue-600"
//                   >
//                     Edit
//                   </Button>
//                 )}
//               </div>
//               <p className="mt-2 text-base sm:text-lg font-normal whitespace-pre-line break-words">
//                 {rule.rules || "No content available."}
//               </p>
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default UserRules;















// ===================== ==>

  "use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useSelector } from "react-redux";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";

const APPKEY =
  "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

const UserRules = () => {
  const [isEditingIndex, setIsEditingIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const ladderId = useSelector((state) => state.user?.user?.ladder_id);
  const userType = useSelector((state) => state.user?.user?.user_type); // admin / user

  const [rules, setRules] = useState([]);
  const [tempTitle, setTempTitle] = useState("");
  const [tempContent, setTempContent] = useState("");

  // fetch rules
  useEffect(() => {
    const fetchRules = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `https://ne-games.com/leaderBoard/api/user/getRulesSuggestion?ladder_id=${ladderId}`,
          { headers: { APPKEY } }
        );

        if (res.data.status === 200 && Array.isArray(res.data.data)) {
          setRules(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching rules:", error);
      } finally {
        setLoading(false);
      }
    };

    if (ladderId) fetchRules();
  }, [ladderId]);

  const handleEdit = (index) => {
    setIsEditingIndex(index);
    setTempTitle(rules[index].title || "");
    setTempContent(rules[index].content || "");
  };

  const handleSave = (index) => {
    const updatedRules = [...rules];
    updatedRules[index] = {
      ...updatedRules[index],
      title: tempTitle,
      content: tempContent,
    };
    setRules(updatedRules);
    setIsEditingIndex(null);
    setShowSuccessDialog(true); // ✅ Show dialog after saving
  };

  const handleCancel = () => {
    setIsEditingIndex(null);
  };

  if (loading) return <p className="text-gray-600">Loading rules...</p>;

  return (
    <div className="space-y-6 w-full px-4 sm:px-6 md:px-8 max-w-full">
      {rules.map((rule, index) => (
        <div key={index} className="space-y-2 w-full">
          {isEditingIndex === index && userType === "admin" ? (
            <div className="space-y-3 w-full">
              <Input
                className="text-xl sm:text-2xl font-bold text-blue-900 w-full"
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
              />
              <Textarea
                className="w-full"
                rows={4}
                value={tempContent}
                onChange={(e) => setTempContent(e.target.value)}
              />
              <div className="flex flex-col sm:flex-row justify-end gap-2 w-full">
                <Button
                  onClick={() => handleSave(index)}
                  className="mt-2 sm:mt-0 bg-blue-600 cursor-pointer px-6 sm:px-8 rounded font-semibold hover:bg-blue-700 w-full sm:w-auto"
                >
                  Save
                </Button>
                <Button
                  variant="secondary"
                  onClick={handleCancel}
                  className="mt-2 sm:mt-0 bg-red-100 cursor-pointer px-6 sm:px-8 rounded font-semibold hover:bg-red-200 w-full sm:w-auto"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="w-full">
              <div className="bg-cyan-200 text-blue-900 text-xl sm:text-2xl font-bold px-2 py-2 rounded flex justify-between items-center flex-wrap">
                <span className="break-words">{rule.title || "No Title"}</span>
                {userType === "admin" && (
                  <Button
                    size="sm"
                    onClick={() => handleEdit(index)}
                    className="mt-2 sm:mt-0 bg-blue-500 text-white hover:bg-blue-600"
                  >
                    Edit
                  </Button>
                )}
              </div>
              <p className="mt-2 text-base sm:text-lg font-normal whitespace-pre-line break-words">
                {rule.rules || "No content available."}
              </p>
            </div>
          )}
        </div>
      ))}

      {/* ✅ Success AlertDialog */}
      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-green-600">
              Content Changes Successful
            </AlertDialogTitle>
          </AlertDialogHeader>
          <p className="text-gray-700">
            Your rule changes have been updated successfully!
          </p>
          <AlertDialogFooter>
            <Button
              onClick={() => setShowSuccessDialog(false)}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              OK
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UserRules;

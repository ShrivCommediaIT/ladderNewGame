// // import React from 'react'
// // import LoginUser from '@/components/pages/users/LoginUser'

// // const LoginUserRouter = ({param}) => {
// //   return (
// //     <div>
// //         <LoginUser ladderId={ladderId} />
// //     </div>
// //   )
// // }

// // export default LoginUserRouter











// // app/login-user/[encodedId]/page.jsx or similar
// "use client";
// import React, { useEffect, useState } from "react";
// import LoginUser from "@/components/pages/users/LoginUser";

// const LoginUserRouter = ({ params }) => {
//   const { encodedId } = params;
//   const [ladderId, setLadderId] = useState(null);

//   useEffect(() => {
//     try {
//       const decodedId = atob(encodedId);
//       console.log("✅ Decoded Ladder ID:", decodedId);
//       setLadderId(decodedId);
//     } catch (err) {
//       console.error("❌ Invalid encoded ID:", err);
//     }
//   }, [encodedId]);

//   return <LoginUser ladderId={ladderId} />;
// };

// export default LoginUserRouter;









"use client";
import React, { useEffect, useState } from "react";
import LoginUser from "@/components/pages/users/LoginUser";

const LoginUserRouter = ({ params }) => {
  const { encodedId } = params;
  const [ladderId, setLadderId] = useState(null);

  useEffect(() => {
    try {
      const decodedId = atob(encodedId);
      console.log("✅ Decoded Ladder ID:", decodedId);
      setLadderId(decodedId);
    } catch (err) {
      console.error("❌ Invalid encoded ID:", err);
    }
  }, [encodedId]);

  return <LoginUser ladderId={ladderId} />;
};

export default LoginUserRouter;

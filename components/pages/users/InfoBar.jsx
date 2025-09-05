// "use client";

// import Marquee from "react-fast-marquee";

// export default function InfoBar() {
//   return (
//     <div className=" py-1">
//       {/* <Marquee pauseOnHover={true} speed={40}>
     
//       </Marquee> */}

//       <p className="text-md bg-white/50 py-2 font-semibold px-4 rounded-lg">
//         <span>Click on your icon to:</span> Move up after a win, change status, edit details,
//         upload avatar, get stats, challenge others above you
//       </p>
//     </div>
//   );
// }




// ========================== ==>


  "use client";

import Marquee from "react-fast-marquee";

export default function InfoBar() {
  return (
    <div className="w-full py-1 px-2 sm:px-0 md:px-0">
      {/* Optional Marquee */}
      {/* <Marquee pauseOnHover={true} speed={40}>
        {/* Add scrolling text here */}
      {/* </Marquee> */}

      <p className="bg-white/60 dark:bg-gray-800/60 py-2 px-3 sm:px-4 md:px-6 rounded-lg text-sm sm:text-base md:text-lg font-semibold text-gray-800 dark:text-gray-200 leading-relaxed text-center sm:text-left">
        <span className="font-bold">Click on your icon to:</span> Move up after a win, change status, edit details, upload avatar, get stats, challenge others above you
      </p>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import BgHome from "@/public/homeLogo.png";
import Facebook from "@/public/facebook.png";
import { Button } from "@/components/ui/button";

export default function SubscriptionPlan() {
  const [monthlyPlayers, setMonthlyPlayers] = useState(20);
  const [yearlyPlayers, setYearlyPlayers] = useState(20);

  const monthlyCost = monthlyPlayers * 1.33; // £3 per player per month
  const yearlyCost = yearlyPlayers * 1 * 12;
  const discount25 = yearlyCost * 0.25; // 25% nikal liya

  return (
    <main
      className="px-4 py-10 sm:px-8 md:px-12 lg:px-20 xl:px-32 max-w-6xl mx-auto min-h-screen overflow-hidden"
      style={{
        backgroundImage: "url('/bgHome.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "200px",
      }}
    >
      {/* ✅ Logo */}

      {/* ✅ Heading */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6 relative text-center bg-yellow-100/90 border border-yellow-300 p-8 rounded-lg shadow-md "
      >
        <div className="absolute w-full flex items-center justify-center sm:justify-start sm:left-[42%] left-[2%] top-[-56]">
          <Image
            src={BgHome}
            alt="bghome"
            height={100}
            width={100}
            className="w-36 sm:w-32 md:w-28 lg:w-42"
          />
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-wide text-gray-800 uppercase py-4">
          Payment Plans & Size of Ladder
        </h1>

        {/* <div className="bg-yellow-200 border border-yellow-400 p-6 rounded-lg space-y-4">
          <h1 className="text-2xl">
            Please select your payment plan and size of ladder
          </h1>
          <p className="text-md text-justify sm:text-md">
            <span className="bg-yellow-300 p-1 font-semibold">
              Note on Yearly Plans:
            </span>{" "}
            Please leave some headroom to add players. If you go over your
            chosen ladder size, we will bill you for 10 places pro-rata for the
            remainder of the year.
          </p>
        </div> */}
      </motion.section>

      {/* ✅ Subscription Cards */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10"
      >
        {/* Monthly Subscription */}
        <motion.div
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="bg-gradient-to-b from-yellow-700 to-yellow-100 p-6 rounded-lg shadow-lg border text-center space-y-2"
        >
          <h2 className="text-xl font-bold text-yellow-300">
            Monthly Subscription
          </h2>
          <p className="text-lg font-semibold text-gray-300">
            Ideal for short term ladders
          </p>

          <div className="bg-gradient-to-b from-yellow-300 to-yellow-100 border border-black border-dashed rounded-md space-y-4 px-8 py-8">
            <p className="font-semibold">£1.33 per player per month</p>

            <select
              value={monthlyPlayers}
              onChange={(e) => setMonthlyPlayers(Number(e.target.value))}
              className="border border-gray-400 rounded p-2 w-full"
            >
              {[10, 20, 30, 40, 50].map((size) => (
                <option key={size} value={size}>
                  {size} Players
                </option>
              ))}
            </select>

            <p className="font-bold">
              Total Cost <br /> £{monthlyCost} <br /> per month
            </p>
            <p className="text-lg text-orange-700 ">
              Can be cancelled at anytime
            </p>

            <div>
              <Button className="cursor-pointer shadow">Pay Now</Button>
            </div>
          </div>
        </motion.div>

        {/* Yearly Subscription */}
        <motion.div
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="bg-gradient-to-b from-green-500 to-green-100 p-6 rounded-lg shadow-lg border text-center space-y-2 "
        >
          <h2 className="text-xl font-bold text-yellow-100">
            Yearly Subscription
          </h2>
          <p className="text-lg font-semibold text-black">
            Ideal for long term ladders
          </p>

          <div className="bg-gradient-to-b from-blue-200 to-yellow-100 border border-black border-dashed shadow-lg rounded-md space-y-2 px-8 py-8">
            <p className="font-semibold">£12 per player per year</p>
            <p className="font-semibold italic text-sm">
              (25% discount on monthly charge)
            </p>

            <select
              value={yearlyPlayers}
              onChange={(e) => setYearlyPlayers(Number(e.target.value))}
              className="border border-gray-400 rounded p-2 w-full"
            >
              {[10, 20, 30, 40, 50].map((size) => (
                <option key={size} value={size}>
                  {size} Players
                </option>
              ))}
            </select>

            <p className="font-bold">
              Total Cost <br /> £{yearlyCost} <br /> per year
            </p>
            <p className="text-lg text-orange-700">Reviewed each year</p>

             <div>
              <Button className="cursor-pointer shadow">Pay Now</Button>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* ✅ Footer Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-yellow-100/90 border-t border-yellow-300 py-8 px-6 sm:px-12 mt-12"
        style={{
          backgroundImage: "url('/bgHome.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      >
        <div className="text-center">
          <h1 className="font-semibold text-2xl underline text-blue-600">
            <a
              href="/pricing.pdf" // apni PDF ka path yahaan dalna
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-blue-600 transition-all duration-300 
     after:content-[''] after:absolute after:left-0 after:bottom-0 
     after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-blue-500 after:to-purple-500  
     hover:after:w-full after:transition-all after:duration-500"
            >
              Our Guide to Pricing
            </a>
          </h1>
          <br />
          <h1 className="font-semibold text-2xl underline text-blue-600">
            Follow us on:
          </h1>
          <br />
          <div className="flex items-center justify-center gap-8">
            <Link
              href="https://www.facebook.com/profile.php?id=61580051563946 "
              target="_blank"
              className="flex items-end justify-center"
            >
              <Image src={Facebook} height={50} width={50} alt="facebook1" />
              <span className="font-semibold text-2xl text-blue-600">1</span>
            </Link>
            <Link
              href=" https://www.facebook.com/profile.php?id=61561085668817"
              target="_blank"
              className="flex items-end justify-center"
            >
              <Image src={Facebook} height={50} width={50} alt="facebook2" />
              <span className="font-semibold text-2xl text-blue-600">2</span>
            </Link>
          </div>
        </div>
      </motion.section>

      <div className="w-full text-center space-y-4">
        {/* Logo */}
        {/* <div className="flex justify-center">
            <div className="w-full flex items-center justify-center">
              <Image
                src={BgHome}
                alt="bghome"
                height={100}
                width={100}
                className="w-36 sm:w-32 md:w-28 lg:w-42"
              />
            </div>
          </div> */}

        <div className="bg-white p-6 border border-black w-full shadow rounded-md">
          <div className=" w-full gap-4">
            {/* Address */}
            <h1 className="font-semibold">
              Sports Solutions Pro – a subsidiary of NE Games Ltd
            </h1>
            <h1>
              NE Games Ltd (Company No. 12345678) Registered in England & Wales
            </h1>
            <h1>
              Registered Office: Richmond House, Lawnswood Business Park,
              Redvers Close, Leeds LS16 6QY{" "}
            </h1>
            <h1>
              An ISO 9001 : 2015 Certified. Designed and Developed by Shriv
              ComMedia Solutions Pvt. Ltd. - Software Development Company in
              India. All Rights Reserved -{" "}
              <Link
                href="https://www.commediait.com/"
                target="_blank"
                className="relative text-blue-600 transition-all duration-300 
               after:content-[''] after:absolute after:left-0 after:bottom-0 
               after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-blue-500 after:to-purple-500 
               hover:after:w-full after:transition-all after:duration-500 "
              >
                www.commediait.com
              </Link>
            </h1>
          </div>
        </div>

        {/* Policy Links */}
        <p className="text-xs sm:text-sm md:text-md text-center text-gray-600 py-4 flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center">
          <Link
            href="https://ne-games.com/privacy_policy"
            target="_blank"
            className="relative text-blue-600 transition-all duration-300 
               after:content-[''] after:absolute after:left-0 after:bottom-0 
               after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-blue-500 after:to-purple-500 
               hover:after:w-full after:transition-all after:duration-500"
          >
            Data and Privacy Policy
          </Link>
          <span className="hidden sm:block">|</span>
          <a
            href="/refundPolicy.pdf" // apni PDF ka path yahaan dalna
            target="_blank"
            rel="noopener noreferrer"
            className="relative text-blue-600 transition-all duration-300 
     after:content-[''] after:absolute after:left-0 after:bottom-0 
     after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-blue-500 after:to-purple-500  
     hover:after:w-full after:transition-all after:duration-500"
          >
            Refund Policy
          </a>

          <span className="hidden sm:block">|</span>
          <Link
            href="https://ne-games.com/terms_and_conditions"
            target="_blank"
            className="relative text-blue-600 transition-all duration-300 
               after:content-[''] after:absolute after:left-0 after:bottom-0 
               after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-blue-500 after:to-purple-500 
               hover:after:w-full after:transition-all after:duration-500"
          >
            Terms and Conditions
          </Link>
        </p>
      </div>
    </main>
  );
}

import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function ThankYou() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0b] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(242,182,34,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(242,182,34,0.08),transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,#0b0b0b,#111111,#171717)]" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-2xl"
        >
          <div className="rounded-[28px] border border-white/10 bg-white/[0.05] p-6 text-center shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8 md:p-10">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.28)] sm:h-24 sm:w-24">
              <img
                src={logo}
                alt="Brand Aid Logo"
                className="h-20 w-20 object-cover sm:h-16 sm:w-16"
              />
            </div>

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/12 ring-1 ring-green-400/20">
              <span className="text-3xl text-green-300">✓</span>
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">
              Thank You!
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/68 sm:text-base sm:leading-8 md:text-lg">
              Your registration has been submitted successfully. We appreciate
              your interest in joining Brand Aid’s PlayStation competition.
            </p>

            {/* <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={() => navigate("/welcome")}
                className="rounded-2xl bg-[#f2b622] px-6 py-3 text-base font-semibold text-black shadow-[0_10px_30px_rgba(242,182,34,0.2)] transition hover:bg-[#ffd057]"
              >
                Back to Home
              </button>

              <button
                onClick={() => navigate("/register")}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-3 text-base font-semibold text-white transition hover:bg-white/[0.08]"
              >
                Register Another
              </button>
            </div> */}
            <p className="text-slate-400 mt-10">
              {" "}
              Developed by the Activation Team
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

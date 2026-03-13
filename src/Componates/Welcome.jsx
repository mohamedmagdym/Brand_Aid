import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0b0b0b] via-[#111111] to-[#1a1a1a] text-white">
      <div className="absolute inset-0">
        <div className="absolute -top-20 -left-16 h-52 w-52 rounded-full bg-[#f2b622]/20 blur-3xl md:-top-24 md:-left-24 md:h-72 md:w-72" />
        <div className="absolute top-1/4 -right-16 h-56 w-56 rounded-full bg-[#f2b622]/10 blur-3xl md:top-1/3 md:-right-20 md:h-80 md:w-80" />
        <div className="absolute bottom-0 left-1/3 h-44 w-44 rounded-full bg-white/5 blur-3xl md:h-64 md:w-64" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-6xl"
        >
          <div className="rounded-[24px] border border-white/10 bg-white/[0.06] p-4 shadow-2xl backdrop-blur-xl sm:rounded-[28px] sm:p-6 md:rounded-[32px] md:p-10">
            <div className="grid items-center gap-8 md:gap-10 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.15 }}
                className="order-1"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="mb-6 flex h-26 w-26 items-center justify-center rounded-full bg-gradient-to-br from-white to-neutral-100 shadow-[0_10px_40px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:mb-8 sm:h-28 sm:w-28 md:h-32 md:w-32"
                >
                  <img
                    src={logo}
                    alt="Brand Aid Logo"
                    className="h-26 w-26 object-cover sm:h-20 sm:w-20 md:h-24 md:w-24"
                  />
                </motion.div>

                <span className="mb-4 inline-block rounded-full border border-[#f2b622]/30 bg-[#f2b622]/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[#f7cf63] sm:px-4 sm:text-xs md:text-sm">
                  Brand Aid Internal Event
                </span>

                <h1 className="mb-4 text-4xl font-bold leading-[1.05] text-white sm:mb-5 sm:text-5xl md:text-6xl lg:text-7xl">
                  Join the PlayStation Competition and secure your spot.
                </h1>

                <p className="mb-6 max-w-xl text-sm leading-7 text-white/70 sm:mb-8 sm:text-base sm:leading-8 md:text-lg">
                  Brand Aid Advertising is inviting its employees to take part
                  in a special entertainment event featuring an exciting
                  PlayStation competition. It’s a chance to enjoy the moment,
                  compete with your colleagues, and be part of a fun team
                  experience. Registration is limited, and only the first 32
                  participants will be accepted.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate("/register")}
                    className="w-full rounded-2xl bg-[#f2b622] px-6 py-3 text-base font-semibold text-black shadow-lg transition hover:bg-[#ffd057] sm:w-auto sm:px-8 sm:text-lg"
                  >
                    Register Now
                  </motion.button>

                  <span className="text-sm leading-6 text-white/55 sm:text-sm">
                    Limited to the first 32 employees only.
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.25 }}
                className="order-2 relative"
              >
                <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5 shadow-xl sm:rounded-[28px] sm:p-6 md:p-8">
                  <div className="mb-5 flex items-center gap-3 sm:mb-6">
                    <div className="h-3 w-3 rounded-full bg-[#f87171]" />
                    <div className="h-3 w-3 rounded-full bg-[#f2b622]" />
                    <div className="h-3 w-3 rounded-full bg-[#4ade80]" />
                  </div>

                  <div className="space-y-4 sm:space-y-5">
                    <div>
                      <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#f7cf63]/70 sm:text-sm">
                        Event Details
                      </p>
                      <h3 className="text-xl font-semibold leading-snug text-white sm:text-2xl">
                        A fun in-house competition created for the Brand Aid
                        team.
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 sm:gap-4 sm:pt-4">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-sm text-white/50">Competition</p>
                        <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                          PlayStation Challenge
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-sm text-white/50">Who Can Join</p>
                        <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                          Brand Aid Employees
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-sm text-white/50">Availability</p>
                        <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                          First 32 Only
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-sm text-white/50">What To Do</p>
                        <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                          Register Early
                        </p>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -bottom-6 -right-6 h-20 w-20 rounded-full bg-[#f2b622]/20 blur-2xl sm:-bottom-8 sm:-right-8 sm:h-24 sm:w-24"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

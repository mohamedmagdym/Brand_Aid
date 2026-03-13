import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function RegisterForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    department: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    console.log("1- Submit button clicked");
    console.log("2- Form data before sending:", formData);

    try {
      const response = await fetch(
        "https://brand-aid-api.vercel.app/api/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      console.log("3- Request sent to backend");
      console.log("4- Response status:", response.status);

      const data = await response.json();
      console.log("5- Response data from backend:", data);

      if (response.ok) {
        console.log("6- Frontend success: request completed successfully");
        navigate("/thank-you");
      } else {
        console.log("6- Frontend failed: backend returned an error");
      }
    } catch (error) {
      console.log("6- Frontend failed: fetch error");
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0b] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(242,182,34,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(242,182,34,0.08),transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,#0b0b0b,#111111,#171717)]" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 md:px-8 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-6xl"
        >
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.05] shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              <div className="relative border-b border-white/10 p-5 sm:p-8 md:p-10 lg:border-b-0 lg:border-r">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.28)] sm:h-24 sm:w-24">
                  <img
                    src={logo}
                    alt="Brand Aid Logo"
                    className="h-20 w-20 object-cover sm:h-16 sm:w-16"
                  />
                </div>

                <span className="mb-4 inline-flex rounded-full border border-[#f2b622]/30 bg-[#f2b622]/10 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[#f7cf63] sm:px-4 sm:text-xs">
                  Brand Aid Event Registration
                </span>

                <h1 className="max-w-lg text-3xl font-bold leading-[1.05] sm:text-4xl md:text-5xl">
                  Save your seat in the PlayStation competition.
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-white/68 sm:text-base sm:leading-8">
                  Complete the registration form to join Brand Aid’s internal
                  PlayStation event. Participation is limited, and only the
                  first 32 employees will be accepted.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Event
                    </p>
                    <p className="mt-2 text-base font-semibold text-white">
                      PlayStation Challenge
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Availability
                    </p>
                    <p className="mt-2 text-base font-semibold text-white">
                      First 32 Employees
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-[#f2b622]/15 bg-[#f2b622]/8 p-4">
                  <p className="text-sm leading-7 text-[#f6deb0]">
                    Please make sure your information is accurate before
                    submitting your registration.
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-8 md:p-10">
                <div className="mb-6 flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-[#f87171]" />
                  <div className="h-3 w-3 rounded-full bg-[#f2b622]" />
                  <div className="h-3 w-3 rounded-full bg-[#4ade80]" />
                </div>

                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                    Participant Details
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-white/58 sm:text-base">
                    Fill in the form below to complete your registration.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-white/75">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Enter your first name"
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-[#f2b622] focus:ring-2 focus:ring-[#f2b622]/20"
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-white/75">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Enter your last name"
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-[#f2b622] focus:ring-2 focus:ring-[#f2b622]/20"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-[#f2b622] focus:ring-2 focus:ring-[#f2b622]/20"
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Department
                    </label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-[#f2b622] focus:ring-2 focus:ring-[#f2b622]/20"
                      required
                      disabled={isSubmitting}
                    >
                      <option
                        value=""
                        disabled
                        className="bg-[#111111] text-white/60"
                      >
                        Select your department
                      </option>
                      <option
                        value="Activation Team"
                        className="bg-[#111111] text-white"
                      >
                        Activation Team
                      </option>
                      <option
                        value="In-Store Team"
                        className="bg-[#111111] text-white"
                      >
                        In-Store Team
                      </option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <motion.button
                      whileHover={!isSubmitting ? { scale: 1.01 } : {}}
                      whileTap={!isSubmitting ? { scale: 0.985 } : {}}
                      type="submit"
                      disabled={isSubmitting}
                      className={`flex w-full items-center justify-center gap-3 rounded-2xl px-6 py-3.5 text-base font-semibold shadow-[0_10px_30px_rgba(242,182,34,0.2)] transition sm:text-lg ${
                        isSubmitting
                          ? "cursor-not-allowed bg-[#d9a514] text-black/80 opacity-90"
                          : "bg-[#f2b622] text-black hover:bg-[#ffd057]"
                      }`}
                    >
                      {isSubmitting && (
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-black/25 border-t-black" />
                      )}
                      <span>
                        {isSubmitting ? "Submitting..." : "Submit Registration"}
                      </span>
                    </motion.button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

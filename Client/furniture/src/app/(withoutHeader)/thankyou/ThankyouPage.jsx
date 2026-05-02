"use client";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 text-white p-6">
      {/* Success Icon Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
      >
        <CheckCircle size={100} className="text-white mb-6 drop-shadow-2xl" />
      </motion.div>

      {/* Main Text */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-4xl font-bold mb-4 text-center"
      >
        Thank You for Showing Your Interest!
      </motion.h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-lg text-center max-w-xl text-white/90 leading-relaxed"
      >
        Your OTP has been successfully verified and your account has been created.  
        We truly appreciate your interest in joining our community.  
        Keep an eye on your inbox for exciting updates, offers, and helpful resources coming your way!
      </motion.p>

      {/* Divider */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "60%" }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="h-[2px] bg-white/50 mt-8 mb-6"
      ></motion.div>

      {/* Extra Info */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-white/80 mb-10"
      >
        We’re thrilled to have you onboard.  
        Let’s make something amazing together 🚀
      </motion.p>

      {/* Back to Home Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <Link
          href="/"
          className="bg-white text-orange-600 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-orange-100 transition"
        >
          Go to Home
        </Link>
      </motion.div>

      {/* Footer */}
      <p className="mt-10 text-sm text-white/60">
        ©  MONSTA | All rights reserved
      </p>
    </div>
  );
}

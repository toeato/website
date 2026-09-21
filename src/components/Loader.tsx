import { motion } from "motion/react";

export const Loader = () => {
  return (
    <motion.div
      className="fixed inset-0 z-100 flex items-center justify-center"
      style={{ background: "rgba(0, 0, 0, 0.5)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="h-10 w-10 rounded-full border-4 border-white/30 border-t-white"
        animate={{ rotate: 360 }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </motion.div>
  );
};

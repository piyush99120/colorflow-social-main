import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import heroBannerImage from "@/assets/hero-banner.jpg";

const mockConnections = [
  {
    name: "Sarah Johnson",
    role: "Senior Product Manager",
    company: "TechCorp",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Michael Chen",
    role: "Tech Lead",
    company: "InnovateLabs",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Emily Rodriguez",
    role: "UX Design Director",
    company: "DesignStudio",
    image: "https://randomuser.me/api/portraits/women/47.jpg",
  },
];

export const HeroBanner = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="card-elegant p-0 overflow-hidden"
    >
      <div className="relative h-[32rem] md:h-[36rem]">
        {/* Background Image */}
        <img
          src={heroBannerImage}
          alt="Grow Your Network"
          className="w-full h-full object-cover"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-secondary/60 to-tertiary/40" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Grow Your Professional Network
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-white/90 text-lg mb-8 max-w-xl"
          >
            Get a sneak peek of how you can send requests, connect with nearby
            people, and engage with recruiters — all available once you log in.
          </motion.p>

          {/* Preview Cards */}
          <motion.div
            className="flex gap-6 flex-wrap justify-center mb-10"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.2 },
              },
            }}
          >
            {mockConnections.map((user, i) => (
              <motion.div
                key={i}
                className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-5 w-60 hover:scale-105 transition"
                whileHover={{ y: -5 }}
              >
                <img
                  src={user.image}
                  alt={user.name}
                  className="w-16 h-16 rounded-full border-4 border-gradient-to-r from-purple-500 to-blue-500 mx-auto mb-3 object-cover"
                />
                <h4 className="font-semibold text-gray-900">{user.name}</h4>
                <p className="text-sm text-gray-600">{user.role}</p>
                <p className="text-xs text-gray-400">{user.company}</p>

                <div className="mt-4 flex justify-center">
                  <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow">
                    Available after login
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 transition-all duration-300"
            >
              <Play size={20} className="mr-2" />
              Learn More
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

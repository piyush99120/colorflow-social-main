import { motion } from "framer-motion";
import networkMapImage from "@/assets/network-map.jpg";

interface Person {
  id: string;
  name: string;
  avatar: string;
  company: string;
  position: { top: string; left: string }; // position on map
}

interface NetworkMapProps {
  people: Person[];
}

export const NetworkMap = ({ people }: NetworkMapProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl overflow-hidden shadow-lg"
    >
      {/* Background Map */}
      <div className="relative h-[500px] w-full">
        <img
          src={networkMapImage}
          alt="Network Map"
          className="w-full h-full object-cover"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Floating people on map */}
        {people.map((person, index) => (
          <motion.div
            key={person.id}
            className="absolute group"
            style={{ top: person.position.top, left: person.position.left }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
          >
            {/* Avatar */}
            <motion.img
              src={person.avatar}
              alt={person.name}
              className="w-12 h-12 rounded-full border-2 border-white shadow-lg cursor-pointer"
              whileHover={{ scale: 1.2 }}
            />

            {/* Info card on hover */}
            <div className="absolute top-14 left-1/2 -translate-x-1/2 hidden group-hover:block">
              <div className="backdrop-blur-md bg-white/80 p-3 rounded-xl shadow-xl w-40 text-center">
                <h4 className="text-sm font-semibold text-heading">
                  {person.name}
                </h4>
                <p className="text-xs text-body-text">{person.company}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Title overlay */}
        <div className="absolute bottom-6 left-6">
          <h3 className="text-white font-semibold text-2xl">
            People Around You
          </h3>
          <p className="text-white/80 text-sm">
            Connect with professionals in real-time
          </p>
        </div>
      </div>
    </motion.div>
  );
};

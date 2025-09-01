import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MessageCircle, X, Check, MapPin, Briefcase } from 'lucide-react';

interface ConnectionCardProps {
  name: string;
  title: string;
  company?: string;
  location?: string;
  distance?: string;
  experience?: string;
  avatar: string;
  type: 'request' | 'suggestion' | 'recruiter' | 'viewer';
  onChat?: () => void;
  onAccept?: () => void;
  onDecline?: () => void;
  onConnect?: () => void;
  delay?: number;
}

export const ConnectionCard = ({
  name,
  title,
  company,
  location,
  distance,
  experience,
  avatar,
  type,
  onChat,
  onAccept,
  onDecline,
  onConnect,
  delay = 0,
}: ConnectionCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
      className="card-elegant p-6 min-w-[300px] md:min-w-0"
    >
      {/* Avatar with Gradient Ring */}
      <div className="flex items-start gap-4 mb-4">
        <div className="avatar-gradient-ring">
          <img
            src={avatar}
            alt={name}
            className="w-16 h-16 rounded-full object-cover"
          />
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-heading text-lg mb-1">{name}</h3>
          <p className="text-body-text text-sm mb-2">{title}</p>
          
          {company && (
            <div className="flex items-center gap-1 text-subtle-text text-xs mb-1">
              <Briefcase size={12} />
              <span>{company}</span>
            </div>
          )}
          
          {location && (
            <div className="flex items-center gap-1 text-subtle-text text-xs mb-1">
              <MapPin size={12} />
              <span>{location}</span>
              {distance && <span className="ml-2">• {distance}</span>}
            </div>
          )}
          
          {experience && (
            <p className="text-subtle-text text-xs">{experience}</p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        {type === 'request' && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={onDecline}
              className="flex-1 hover:border-destructive hover:text-destructive"
            >
              <X size={16} className="mr-1" />
              Not Now
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onChat}
              className="flex-1 btn-outline-gradient"
            >
              <MessageCircle size={16} className="mr-1" />
              Chat
            </Button>
            <Button
              size="sm"
              onClick={onAccept}
              className="flex-1 btn-gradient-primary"
            >
              <Check size={16} className="mr-1" />
              Accept
            </Button>
          </>
        )}
        
        {(type === 'suggestion' || type === 'recruiter' || type === 'viewer') && (
          <Button
            size="sm"
            onClick={onConnect}
            className="w-full btn-gradient-primary"
          >
            Connect
          </Button>
        )}
      </div>
    </motion.div>
  );
};
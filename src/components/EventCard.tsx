import React from 'react';
import { Event, DEPARTMENTS } from '../constants';
import { MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface EventCardProps {
  event: Event;
  view: 'timeline' | 'grid';
}

const EventCard: React.FC<EventCardProps> = ({ event, view }) => {
  const dept = DEPARTMENTS[event.department];
  
  const colorMap = {
    blue: 'border-blue-500 bg-blue-50/50 text-blue-700',
    purple: 'border-purple-500 bg-purple-50/50 text-purple-700',
    yellow: 'border-yellow-500 bg-yellow-50/50 text-yellow-700',
    orange: 'border-orange-500 bg-orange-50/50 text-orange-700',
    green: 'border-green-500 bg-green-50/50 text-green-700',
    pink: 'border-pink-500 bg-pink-50/50 text-pink-700',
  };

  const tagColorMap = {
    blue: 'bg-blue-100 text-blue-700',
    purple: 'bg-purple-100 text-purple-700',
    yellow: 'bg-yellow-100 text-yellow-700',
    orange: 'bg-orange-100 text-orange-700',
    green: 'bg-green-100 text-green-700',
    pink: 'bg-pink-100 text-pink-700',
  };

  if (view === 'timeline') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ y: -4, shadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
        className="flex items-start space-x-6 sm:space-x-10 group"
      >
        <div className="flex flex-col items-center pt-2">
          <span className="text-sm font-bold text-gray-900 font-mono">{event.time}</span>
          <div className="w-1 h-full min-h-[40px] bg-gray-100 mt-2 rounded-full group-last:bg-transparent"></div>
        </div>

        <div className={`flex-1 p-5 rounded-2xl border-l-4 shadow-sm bg-white border transition-all ${colorMap[dept.color]}`}>
          <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
            <h3 className="text-lg font-bold text-gray-900 leading-tight">{event.title}</h3>
            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${tagColorMap[dept.color]}`}>
              {event.department}
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-xs text-gray-600 mb-3">
            <div className="flex items-center space-x-1.5">
              <Clock size={14} className="opacity-60" />
              <span>{event.duration}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <MapPin size={14} className="opacity-60" />
              <span>{event.venue}</span>
            </div>
          </div>

          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8, shadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)' }}
      className={`p-6 rounded-2xl border-t-4 bg-white border shadow-sm transition-all h-full flex flex-col ${colorMap[dept.color]}`}
    >
      <div className="flex justify-between items-start mb-4">
        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${tagColorMap[dept.color]}`}>
          {event.department}
        </span>
        <span className="text-xs font-mono font-bold text-gray-500">{event.time}</span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
      <p className="text-sm text-gray-500 mb-6 flex-1 italic line-clamp-3">
        {event.description}
      </p>

      <div className="space-y-2 pt-4 border-t border-gray-50">
        <div className="flex items-center text-xs text-gray-600 space-x-2">
          <MapPin size={14} className="text-gray-400" />
          <span>{event.venue}</span>
        </div>
        <div className="flex items-center text-xs text-gray-600 space-x-2">
          <Clock size={14} className="text-gray-400" />
          <span>{event.duration}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;

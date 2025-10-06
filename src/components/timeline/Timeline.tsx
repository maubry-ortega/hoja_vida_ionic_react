import React from 'react';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonIcon, IonText } from '@ionic/react';
import { business, school } from 'ionicons/icons';
import { TimelineEvent } from '../../types/profile';

interface TimelineProps {
  events: TimelineEvent[];
}

const TimelineItem: React.FC<{ event: TimelineEvent; isLast: boolean }> = ({ event, isLast }) => {
  const icon = event.type === 'work' ? business : school;
  const iconColor = event.type === 'work' ? 'text-purple-400' : 'text-cyan-400';

  return (
    <div className="flex items-start">
      {/* Icon and Line */}
      <div className="flex flex-col items-center mr-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-700/50 border-2 border-slate-600">
          <IonIcon icon={icon} className={`text-2xl ${iconColor}`} />
        </div>
        {!isLast && <div className="w-0.5 h-full bg-slate-600/50 mt-2"></div>}
      </div>

      {/* Card */}
      <div className="flex-1 pb-12">
        <IonCard className="-mt-1 bg-slate-800/50 border border-slate-700 rounded-2xl shadow-xl">
          <IonCardHeader>
            <IonCardTitle className="text-base font-bold text-white">{event.title}</IonCardTitle>
            <IonText color="medium">
              <p className="text-sm font-semibold">{event.subtitle}</p>
              <p className="text-xs mt-1">{event.date}</p>
            </IonText>
          </IonCardHeader>
          <IonCardContent>
            <p className="text-slate-300 text-sm">{event.description}</p>
          </IonCardContent>
        </IonCard>
      </div>
    </div>
  );
};

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  const sortedEvents = [...events].sort((a, b) => new Date(b.date.split(' - ')[0]).getTime() - new Date(a.date.split(' - ')[0]).getTime());

  return (
    <div className="animate-scale-in">
      {sortedEvents.map((event, index) => (
        <TimelineItem key={index} event={event} isLast={index === sortedEvents.length - 1} />
      ))}
    </div>
  );
};

export default Timeline;

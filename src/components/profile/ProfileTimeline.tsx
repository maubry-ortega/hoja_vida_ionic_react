import React from 'react';

type TimelineItem = {
    title: string;
    subtitle: string;
    date: string;
    description?: string;
};

type Props = {
    items: TimelineItem[];
    title?: string;
};

const ProfileTimeline: React.FC<Props> = ({ items, title }) => {
    return (
        <div>
            {title && <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">{title}</h3>}
            <div className="flex flex-col gap-0 p-4 pt-2">
                {items.map((item, index) => (
                    <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                            <div className="w-3 h-3 rounded-full bg-[#1c2327] border-2 border-[#3b4b54] mt-1.5 shrink-0" />
                            {index !== items.length - 1 && <div className="w-0.5 h-full bg-[#3b4b54] mt-1 mb-1" min-h="20px" />}
                        </div>
                        <div className="flex flex-col pb-6">
                            <h4 className="text-white text-base font-bold leading-tight">{item.title}</h4>
                            <p className="text-[#9db0b9] text-sm font-medium pt-1">{item.subtitle} • {item.date}</p>
                            {item.description && <p className="text-[#9db0b9] text-sm mt-2">{item.description}</p>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProfileTimeline;

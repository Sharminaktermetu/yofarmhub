
import React from "react";

interface SummaryCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  subtitle: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ icon, title, value, subtitle }) => {
  return (
    <div className="bg-white shadow rounded-2xl p-4 flex items-center gap-4 w-full">
      <div className="text-3xl">{icon}</div>
      <div className="space-y-1">
        <h4 className="text-lg font-semibold">{value}</h4>
        <p className="text-gray-600 text-sm">{title}</p>
        <p className="text-[#5BBF88] text-xs">{subtitle}</p>
      </div>
    </div>
  );
};

export default SummaryCard;

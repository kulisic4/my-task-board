import React from "react";

interface CardProps {
  title: string;
  description?: string;
}

const Card: React.FC<CardProps> = ({ title, description }) => {
  return (
    <div className="bg-white p-4 rounded-md shadow-md mb-2">
      <h3 className="font-semibold">{title}</h3>
      {description && <p className="text-sm text-gray-500">{description}</p>}
    </div>
  );
};

export default Card;

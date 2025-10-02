import React from "react";
import Card from "./Card";

interface ListProps {
  title: string;
  cards: { title: string; description?: string }[];
}

const List: React.FC<ListProps> = ({ title, cards }) => {
  return (
    <div className="bg-gray-200 p-4 rounded-md w-64 mr-4">
      <h2 className="font-bold mb-2">{title}</h2>
      {cards.map((card, index) => (
        <Card key={index} title={card.title} description={card.description} />
      ))}
    </div>
  );
};

export default List;

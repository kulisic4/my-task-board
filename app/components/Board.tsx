import React from "react";
import List from "./List";

interface BoardProps {
  lists: {
    title: string;
    cards: { title: string; description?: string }[];
  }[];
}

const Board: React.FC<BoardProps> = ({ lists }) => {
  return (
    <div className="flex p-4 overflow-x-auto">
      {lists.map((list, index) => (
        <List key={index} title={list.title} cards={list.cards} />
      ))}
    </div>
  );
};

export default Board;

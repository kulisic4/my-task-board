import React from "react";
import Board from "./components/Board";

const sampleData = [
  {
    title: "To Do",
    cards: [
      { title: "Learn Next.js", description: "Start with the basics" },
      { title: "Setup Tailwind", description: "Install and configure" },
    ],
  },
  {
    title: "In Progress",
    cards: [{ title: "Build Trello App", description: "Start coding" }],
  },
  {
    title: "Done",
    cards: [{ title: "Choose Project Name", description: "mytaskboard" }],
  },
];

export default function Home() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">MyTaskBoard</h1>
      <Board lists={sampleData} />
    </main>
  );
}

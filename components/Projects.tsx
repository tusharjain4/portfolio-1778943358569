'use client';

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4"><div className="max-w-5xl mx-auto"><h2 className="text-3xl font-bold text-white mb-8">Projects</h2><div className="grid md:grid-cols-2 gap-6">
            <div key="AccessAI - CodeQuest (MERN)" className="bg-gray-800 rounded-lg p-6"><h3 className="text-xl font-semibold text-white">AccessAI - CodeQuest (MERN)</h3><p className="text-gray-400 mt-2">Developed an innovative AI-powered, gamified coding preparation platform designed to facilitate user learning of various programming languages. The platform offers comprehensive support for Solidity, JavaScript, CSS, React, and other frameworks, delivering engaging educational content, challenging coding exercises, and AI-driven assistance powered by Gemini's API.</p></div>
            <div key="Chess.com Backend Clone (MERN)" className="bg-gray-800 rounded-lg p-6"><h3 className="text-xl font-semibold text-white">Chess.com Backend Clone (MERN)</h3><p className="text-gray-400 mt-2">Engineered a robust backend clone of Chess.com using the MERN stack, meticulously replicating core chess gameplay mechanics. Leveraged Socket.IO WebSockets, incorporating advanced features like rooms, namespaces, heartbeats, and reconnection handling, to ensure seamless real-time synchronization of game moves, clocks, and match events such as resignations or draws. Developed secure and scalable RESTful Express APIs for managing user profiles, game states, move histories, and sessions, with stringent security protocols including JWT authentication (access and refresh tokens), Role-Based Access Control (RBAC), rate limiting, and comprehensive CORS policies.</p></div>
          </div></div></section>
  );
}

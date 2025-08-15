import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Topics from "./pages/Topics";
import TopicPage from "./pages/TopicPage";
import Lesson from "./pages/Lesson";
import Header from "./components/Header";

export default function App() {
  return (
    <div
      className="min-h-screen transition-colors duration-500
                    bg-gray-900 text-green-400 dark:bg-gray-100 dark:text-gray-900"
    >
      <Header />

      <main className="p-6 max-w-4xl mx-auto space-y-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/topics/:topicId" element={<TopicPage />} />
          <Route path="/topics/:topicId/:lessonId" element={<Lesson />} />
        </Routes>
      </main>
    </div>
  );
}

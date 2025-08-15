import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { topics } from "../data/lessons";
import useProgress from "../hooks/useProgress";
import { useTheme } from "../context/theme";
import confetti from "canvas-confetti";

export default function Home() {
  const { completed } = useProgress();
  const { theme, toggleTheme } = useTheme();
  const [celebration, setCelebration] = useState(false);

  // Track topics that already had confetti
  useEffect(() => {
    const celebrated = JSON.parse(localStorage.getItem("celebratedTopics") || "[]");

    topics.forEach((topic) => {
      const completedCount = topic.lessons.filter((lesson) =>
        completed.completed.includes(lesson.id)
      ).length;

      const isFullyCompleted = completedCount === topic.lessons.length;

      // Fire confetti only if topic is fully completed and not celebrated yet
      if (isFullyCompleted && !celebrated.includes(topic.id)) {
        // Mark as celebrated
        celebrated.push(topic.id);
        localStorage.setItem("celebratedTopics", JSON.stringify(celebrated));

        // Show celebration overlay
        setCelebration(true);

        // Fire confetti continuously for 4 seconds
        const duration = 4000;
        const end = Date.now() + duration;

        const frame = () => {
          confetti({
            particleCount: 5,
            startVelocity: 30,
            spread: 360,
            origin: { x: Math.random(), y: Math.random() * 0.5 },
            colors: ["#ff0a54", "#ff477e", "#ff7096", "#ff85a1", "#fbb1b1"],
          });
          if (Date.now() < end) {
            requestAnimationFrame(frame);
          } else {
            setCelebration(false);
          }
        };
        frame();
      }
    });
  }, [completed]);

  return (
    <div className="relative p-6 max-w-4xl mx-auto min-h-screen">
      {/* Celebration overlay */}
      {celebration && <div className="fixed inset-0 z-40 pointer-events-none"></div>}

      {/* Header */}
      <div className="flex justify-between items-center mb-6 z-10 relative">
        <h1 className="text-3xl font-bold text-green-600 dark:text-green-400">
          Linux Journey
        </h1>
        <div className="flex items-center space-x-4">
          <div className="px-3 py-1 rounded-full text-sm
            bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
            Total XP: {completed.xp} XP
          </div>
          <button
            onClick={toggleTheme}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors
              ${theme === "dark"
                ? "bg-gray-800 text-green-400 hover:bg-gray-700"
                : "bg-green-500 text-white hover:bg-green-600"}`}
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>

      {/* Topics */}
      <div className="grid sm:grid-cols-2 gap-4 z-10 relative">
        {topics.map((topic) => {
          const topicXp = topic.lessons.reduce(
            (acc, lesson) =>
              completed.completed.includes(lesson.id) ? acc + lesson.xp : acc,
            0
          );

          const completedCount = topic.lessons.filter((lesson) =>
            completed.completed.includes(lesson.id)
          ).length;

          const completionPercentage = Math.round(
            (completedCount / topic.lessons.length) * 100
          );

          const isFullyCompleted = completedCount === topic.lessons.length;

          return (
            <Link
              key={topic.id}
              to={`/topics/${topic.id}`}
              className={`block p-5 rounded-lg transition-transform duration-200 transform shadow-md
                ${isFullyCompleted
                  ? theme === "dark"
                    ? "bg-green-600 border-2 border-green-400 text-white hover:bg-green-500 hover:scale-105"
                    : "bg-green-500 border-2 border-green-700 text-white font-semibold hover:bg-green-400 hover:scale-105"
                  : theme === "dark"
                    ? "bg-gray-800 text-gray-100 hover:bg-green-700 hover:scale-105"
                    : "bg-gray-100 text-gray-900 hover:bg-green-500 hover:text-white hover:scale-105"
                }`}
            >
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">{topic.name}</h2>
                {topicXp > 0 && (
                  <span
                    className={`text-xs px-2 py-1 rounded-full
                      ${isFullyCompleted
                        ? "bg-white text-green-700 font-bold"
                        : theme === "dark"
                          ? "bg-green-900/30 text-green-300"
                          : "bg-green-100 text-green-800"
                      }`}
                  >
                    {topicXp} XP
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {topic.lessons.length} lessons
              </p>

              {/* Progress Bar */}
              <div
                className={`w-full h-2 rounded-full mt-3
                  ${theme === "dark" ? "bg-gray-700" : "bg-gray-300"} overflow-hidden`}
              >
                <div
                  className={`h-2 rounded-full ${
                    isFullyCompleted ? "bg-yellow-400" : "bg-green-700"
                  }`}
                  style={{ width: `${completionPercentage}%` }}
                  aria-label={`${completionPercentage}% complete`}
                ></div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

import { useParams, Link } from "react-router-dom";
import { topics } from "../data/lessons";
import useProgress from "../hooks/useProgress";
import { ChevronRightIcon, CheckCircleIcon } from "@heroicons/react/24/solid";
import { useTheme } from "../context/theme";

export default function TopicPage() {
  const { topicId } = useParams();
  const { theme } = useTheme();
  const topic = topics.find((t) => t.id === topicId);
  const { completed } = useProgress();

  if (!topic) {
    return (
      <div className="p-6 max-w-4xl mx-auto min-h-screen">
        <p className="text-red-500 dark:text-red-400 text-lg">Topic not found</p>
        <Link
          to="/"
          className="mt-4 inline-block text-green-600 dark:text-green-400 hover:underline"
        >
          ← Return to all topics
        </Link>
      </div>
    );
  }

  const completedCount = topic.lessons.filter((lesson) =>
    completed.completed.includes(lesson.id)
  ).length;
  const completionPercentage = Math.round(
    (completedCount / topic.lessons.length) * 100
  );

  return (
    <div className="p-6 max-w-4xl mx-auto min-h-screen space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <Link
            to="/"
            className="text-green-600 dark:text-green-400 hover:underline flex items-center text-sm mb-2"
          >
            ← All Topics
          </Link>
          <h1 className="text-3xl font-bold text-green-600 dark:text-green-400">
            {topic.name}
          </h1>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-sm ${
            theme === "dark"
              ? "bg-green-800/60 text-green-100"
              : "bg-green-700/20 text-green-900 font-semibold"
          }`}
        >
          {completedCount}/{topic.lessons.length} completed
        </div>
      </div>

      {/* Progress Bar */}
      {completionPercentage > 0 && (
        <div className={`w-full rounded-full h-2.5 ${theme === "dark" ? "bg-gray-700" : "bg-gray-300"}`}>
          <div
            className="h-2.5 rounded-full"
            style={{
              width: `${completionPercentage}%`,
              backgroundColor: theme === "dark" ? "#66f099" : "#15803d",
            }}
            aria-label={`${completionPercentage}% complete`}
          ></div>
        </div>
      )}

      {/* Lessons */}
      <ul className="space-y-3">
        {topic.lessons.map((lesson) => {
          const isCompleted = completed.completed.includes(lesson.id);
          return (
            <li key={lesson.id}>
              <Link
                to={`/topics/${topic.id}/${lesson.id}`}
                className={`flex justify-between items-center p-4 rounded-lg transition-colors duration-200 border
                  ${
                    isCompleted
                      ? theme === "dark"
                        ? "bg-green-700/40 border-green-500 hover:bg-green-600/50"
                        : "bg-green-200 border-green-500 hover:bg-green-300"
                      : theme === "dark"
                      ? "bg-gray-800/50 hover:bg-gray-700/50 border-gray-700"
                      : "bg-white hover:bg-green-500 hover:text-white border-gray-200"
                  }`}
              >
                <div className="flex items-center space-x-3">
                  {isCompleted ? (
                    <CheckCircleIcon className="h-5 w-5 text-green-500 dark:text-green-300" />
                  ) : (
                    <div
                      className={`h-5 w-5 rounded-full border ${
                        theme === "dark" ? "border-green-400/50" : "border-gray-400"
                      }`}
                    ></div>
                  )}
                  <span
                    className={`${
                      isCompleted
                        ? theme === "dark"
                          ? "text-green-100"
                          : "text-green-800 font-semibold"
                        : theme === "dark"
                        ? "text-gray-200"
                        : "text-gray-800"
                    }`}
                  >
                    {lesson.title}
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      isCompleted
                        ? theme === "dark"
                          ? "bg-green-600/50 text-green-100"
                          : "bg-green-300 text-green-900 font-semibold"
                        : theme === "dark"
                        ? "bg-gray-700 text-gray-300"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {lesson.xp} XP
                  </span>
                  <ChevronRightIcon
                    className={`h-4 w-4 ${
                      theme === "dark" ? "text-gray-400" : "text-gray-500"
                    }`}
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

import { Link, useParams } from "react-router-dom";
import { topics } from "../data/lessons";
import useProgress from "../hooks/useProgress";
import InteractiveTerminal from "../components/InteractiveTerminal";

export default function Lesson() {
  const { topicId, lessonId } = useParams();
  const topic = topics.find((t) => t.id === topicId);
  const lesson = topic?.lessons.find((l) => l.id === lessonId);
  const { completed, completeLesson, toast } = useProgress();

  if (!topic || !lesson) return <p className="p-6">Lesson not found</p>;

  return (
    <div className="p-6 space-y-6 relative">
      {/* Breadcrumb */}
      <nav className="text-green-300 text-sm">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link to={`/topics/${topic.id}`} className="hover:underline">
          {topic.name}
        </Link>{" "}
        / <span className="text-green-400 font-semibold">{lesson.title}</span>
      </nav>

      {/* Lesson info */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-green-400">{lesson.title}</h1>
        <p className="text-green-200">{lesson.content}</p>
        <p className="text-green-300 font-mono">
          Example command: <code>{lesson.example}</code>
        </p>
      </div>

      {/* Terminal */}
      <div className="mt-4">
        <InteractiveTerminal
          lesson={lesson}
          onComplete={() => completeLesson(lesson.id, lesson.xp)}
        />
      </div>

      {/* Completion message */}
      {completed.completed.includes(lesson.id) && (
        <p className="text-green-400 font-bold mt-2 text-lg">
          🎉 Keep it up! You completed this lesson.
        </p>
      )}

      {/* Toast notification */}
      {toast && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg animate-slide-up">
          {toast}
        </div>
      )}
    </div>
  );
}

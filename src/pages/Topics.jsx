import { useParams, Link } from "react-router-dom";
import { topics } from "../data/lessons";

export default function Topic() {
  const { topicId } = useParams();
  const topic = topics.find((t) => t.id === topicId);

  if (!topic) return <p className="p-6">Topic not found</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-green-400 mb-4">{topic.name}</h1>
      {topic.lessons.map((lesson) => (
        <Link
          key={lesson.id}
          to={`/topics/${topicId}/${lesson.id}`}
          className="block p-3 mb-2 bg-gray-200 dark:bg-gray-800 rounded hover:bg-green-400 dark:hover:bg-green-600 text-gray-900 dark:text-green-300"
        >
          {lesson.title}
        </Link>
      ))}
      <Link to="/" className="text-green-300 hover:underline mt-4 block">← Back to Home</Link>
    </div>
  );
}

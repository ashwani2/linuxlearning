import { Link, useParams } from "react-router-dom";
import { useTheme } from "../context/theme";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { topicId } = useParams();

  return (
    <nav
      className="flex justify-between items-center p-4 border-b transition-colors duration-300
                    border-green-400 
                    bg-black text-green-400
                    "
    >
      {/* Logo */}
      <Link
        to="/"
        className="font-bold text-lg hover:text-green-300 transition"
      >
        Linux Learning
      </Link>

      {/* Right Menu */}
      <div className="flex items-center space-x-4">
        <Link
          to={topicId ? `/topics/${topicId}` : "/topics"}
          className="hover:text-green-300 transition"
        >
          Topics
        </Link>

        <button
          onClick={toggleTheme}
          className="px-3 py-1 border border-green-400 rounded hover:bg-green-400 hover:text-black transition"
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
}

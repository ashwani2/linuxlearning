import { useState, useRef, useEffect } from "react";

export default function InteractiveTerminal({ lesson, onComplete }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState([]);
  const terminalEndRef = useRef(null);

  // Auto-scroll to bottom when output updates
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [output]);

  const handleCommand = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    // Show command
    setOutput((prev) => [...prev, `$ ${trimmed}`]);

    // Check command correctness
    if (trimmed === lesson.example) {
      setOutput((prev) => [...prev, `✅ Command executed successfully! +${lesson.xp} XP`]);
      onComplete(lesson.id, lesson.xp);
    } else {
      setOutput((prev) => [...prev, "❌ Incorrect command, try again"]);
    }

    setInput("");
  };

  return (
    <div className="bg-black text-green-400 font-mono p-4 rounded-md shadow-lg max-w-full">
      {/* Terminal output */}
      <div className="h-64 overflow-y-auto mb-2">
        {output.map((line, idx) => (
          <div key={idx}>{line}</div>
        ))}
        <div ref={terminalEndRef}></div>
      </div>

      {/* Input line */}
      <form onSubmit={handleCommand} className="flex">
        <span className="mr-2">$</span>
        <input
          type="text"
          className="bg-black text-green-400 font-mono outline-none flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
        />
      </form>
    </div>
  );
}

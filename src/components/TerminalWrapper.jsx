export default function TerminalWrapper({ children }) {
  return (
    <div className="bg-black text-green-400 p-4 rounded-md font-mono shadow-lg overflow-auto">
      {children}
    </div>
  );
}

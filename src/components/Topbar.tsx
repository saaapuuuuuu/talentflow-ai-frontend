type TopbarProps = {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
};

export default function Topbar({ darkMode, setDarkMode }: TopbarProps) {
  return (
    <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700
                       px-6 py-4 flex justify-between items-center transition-colors">

      <span className="font-semibold">Dashboard</span>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-3 py-2 rounded-md text-sm
                   bg-gray-200 dark:bg-gray-700
                   text-gray-800 dark:text-gray-200
                   hover:scale-105 transition"
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </header>
  );
}

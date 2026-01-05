export default function Sidebar() {
  const items = [
    "Dashboard",
    "Candidates",
    "Jobs",
    "Rankings",
    "Interviews",
    "Settings",
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800
                      border-r dark:border-gray-700
                      text-gray-900 dark:text-gray-100
                      transition-colors">

      <div className="p-6 text-xl font-bold text-purple-600 dark:text-purple-400">
        TalentFlow AI
      </div>

      <nav className="space-y-1 px-4">
        {items.map((item) => (
          <div
            key={item}
         className="px-4 py-2 rounded text-sm cursor-pointer
           transition-transform transition-colors duration-200 ease-out
           hover:bg-purple-100 hover:translate-x-1
           dark:hover:bg-gray-700"


          >
            {item}
          </div>
        ))}
      </nav>
    </aside>
  );
}

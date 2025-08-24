export default function ThemeSwitch({ isDark, setIsDark }) {
  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className={`w-14 sm:w-16 h-7 sm:h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${
        isDark ? "bg-gray-900" : "bg-yellow-400"
      }`}
    >
      <div
        className={`w-5 sm:w-6 h-5 sm:h-6 rounded-full transform transition-transform duration-300 ${
          isDark
            ? "translate-x-0 bg-yellow-400"
            : "translate-x-6 sm:translate-x-8 bg-gray-800"
        }`}
      />
    </button>
  );
}

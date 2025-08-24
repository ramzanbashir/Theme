export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-5 sm:px-6 py-2 sm:py-3 text-base sm:text-lg font-medium rounded-2xl shadow-lg transition-all duration-300 
                 bg-gray-800 text-white hover:bg-gray-700"
    >
      {text}
    </button>
  );
}

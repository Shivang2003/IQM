export default function StatCard({ card, Icon }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {card.title}
        </p>

        <div
          className="p-2 rounded-lg"
          style={{
            backgroundColor: card.color.background,
            color: card.color.text
          }}
        >
          <Icon size={20} />
        </div>
      </div>

      <div className="mt-4">
        <h2 className="text-3xl font-bold text-gray-800">
          {card.count}
        </h2>
      </div>

    </div>
  );
}
function StatCard({ title, value }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>

        
      </div>

      <h2 className="text-2xl font-bold mt-4">
        {value}
      </h2>
    </div>
  );
}

export default StatCard;
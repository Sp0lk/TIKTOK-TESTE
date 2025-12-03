export default function Card({ title, value, icon: Icon, color }) {
  const colors = {
    blue: "text-blue-600",
    orange: "text-orange-600",
    green: "text-green-600",
    purple: "text-purple-600",
  };

  return (
    <div className="bg-white shadow rounded-lg p-4 border border-slate-200 flex items-center gap-4">
      <div className={`${colors[color]} bg-slate-100 p-3 rounded-full`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-slate-500 text-sm">{title}</p>
        <h2 className="text-xl font-bold text-slate-900">{value}</h2>
      </div>
    </div>
  );
}
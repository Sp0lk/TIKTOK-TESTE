export default function ParsedTable({ title, data }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white shadow p-4 rounded border border-slate-200">
        <h2 className="text-lg font-bold mb-3">{title}</h2>
        <p className="text-slate-500 text-sm">Sem dados.</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow p-4 rounded border border-slate-200 overflow-x-auto">
      <h2 className="text-lg font-bold mb-3">{title}</h2>

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-slate-100 text-left">
            <th className="p-2 border">Nome</th>
            <th className="p-2 border">Cliques</th>
            <th className="p-2 border">IC</th>
            <th className="p-2 border">Compras</th>
            <th className="p-2 border">Receita</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-slate-50">
              <td className="p-2 border">{row.name}</td>
              <td className="p-2 border">{row.clicks ?? 0}</td>
              <td className="p-2 border">{row.ic ?? 0}</td>
              <td className="p-2 border">{row.purchases ?? 0}</td>
              <td className="p-2 border">R$ {(row.revenue ?? 0).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
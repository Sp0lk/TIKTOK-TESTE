export default function SalesTable({ sales }) {
  return (
    <div className="bg-white shadow p-4 rounded border border-slate-200 overflow-x-auto">
      <h2 className="text-lg font-bold mb-3">Vendas</h2>

      {(!sales || sales.length === 0) && (
        <p className="text-slate-500 text-sm">Nenhuma venda encontrada.</p>
      )}

      {sales?.length > 0 && (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left">
              <th className="p-2 border">Hora</th>
              <th className="p-2 border">Pedido</th>
              <th className="p-2 border">Oferta</th>
              <th className="p-2 border">Valor</th>
              <th className="p-2 border">Email</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="p-2 border">{new Date(s.timestamp).toLocaleString()}</td>
                <td className="p-2 border">{s.order_id}</td>
                <td className="p-2 border">{s.offer_name}</td>
                <td className="p-2 border">R$ {Number(s.amount).toFixed(2)}</td>
                <td className="p-2 border">{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
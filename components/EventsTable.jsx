export default function EventsTable({ events }) {
  return (
    <div className="bg-white shadow p-4 rounded border border-slate-200 overflow-x-auto">
      <h2 className="text-lg font-bold mb-3">Eventos</h2>

      {(!events || events.length === 0) && (
        <p className="text-slate-500 text-sm">Nenhum evento encontrado.</p>
      )}

      {events?.length > 0 && (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100">
              <th className="p-2 border">Evento</th>
              <th className="p-2 border">ClickID</th>
              <th className="p-2 border">Hora</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e, i) => (
              <tr key={i}>
                <td className="p-2 border">{e.event}</td>
                <td className="p-2 border">{e.clickid}</td>
                <td className="p-2 border">{new Date(e.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
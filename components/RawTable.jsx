export default function RawTable({ requests }) {
  return (
    <div className="bg-white shadow p-4 rounded border border-slate-200">
      <h2 className="text-lg font-bold mb-3">Logs Brutos</h2>

      {(!requests || requests.length === 0) && (
        <p className="text-slate-500 text-sm">Nenhum dado bruto encontrado.</p>
      )}

      {requests?.length > 0 && (
        <div className="space-y-4">
          {requests.map((req, index) => (
            <pre key={index} className="bg-slate-100 p-3 rounded text-xs overflow-auto border">
{JSON.stringify(req, null, 2)}
            </pre>
          ))}
        </div>
      )}
    </div>
  );
}
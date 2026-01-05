import candidates from "../data/candidates";

export default function CandidateTable() {
  return (
    <div className="bg-white rounded shadow mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Skills</th>
            <th className="p-3 text-left">Score</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c) => (
            <tr key={c.id} className="border-t">
              <td className="p-3">{c.name}</td>
              <td className="p-3">{c.skills}</td>
              <td className="p-3 font-medium">{c.score}</td>
              <td className="p-3">{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

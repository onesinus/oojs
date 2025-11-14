export default function SubmissionsPage() {
  const submissions = [
    { id: 1, title: "AI in Education", status: "Under Review" },
    { id: 2, title: "Quantum Computing Basics", status: "Submitted" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">My Submissions</h1>

      <div className="bg-white border rounded-xl shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {submissions.map((s) => (
              <tr key={s.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{s.title}</td>
                <td className="p-3">{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

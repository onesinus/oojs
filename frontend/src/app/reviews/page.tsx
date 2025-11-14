export default function ReviewsPage() {
  const reviews = [
    { id: 1, title: "Blockchain Security", due: "2025-02-01" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Assigned Reviews</h1>

      <div className="bg-white p-4 border rounded-xl shadow-sm">
        {reviews.map((r) => (
          <div key={r.id} className="p-3 border-b last:border-none">
            <p className="font-medium">{r.title}</p>
            <p className="text-sm text-gray-500">Due {r.due}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

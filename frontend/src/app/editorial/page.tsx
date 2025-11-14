export default function EditorialPage() {
  const queue = [
    { id: 1, title: "Neural Embeddings", stage: "Awaiting Reviewer Assignment" },
    { id: 2, title: "Agritech Innovation", stage: "Review Completed" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Editorial Queue</h1>

      <div className="bg-white border rounded-xl shadow-sm divide-y">
        {queue.map((q) => (
          <div key={q.id} className="p-4 hover:bg-gray-50">
            <p className="font-medium">{q.title}</p>
            <p className="text-sm text-gray-500">{q.stage}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

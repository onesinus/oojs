export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-sm text-gray-500">Total Submissions</p>
          <h2 className="text-3xl font-bold mt-2">4</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-sm text-gray-500">Under Review</p>
          <h2 className="text-3xl font-bold mt-2">2</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-sm text-gray-500">Decisions Received</p>
          <h2 className="text-3xl font-bold mt-2">1</h2>
        </div>
      </div>
    </div>
  );
}

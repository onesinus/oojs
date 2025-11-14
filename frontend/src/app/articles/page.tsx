import Link from "next/link";
import AppLayout from "@/components/AppLayout";

const mockData = [
  { id: 1, title: "Deep Learning in Medicine", status: "Under Review" },
  { id: 2, title: "AI Education Trends", status: "Submitted" },
];

export default function ArticlesPage() {
  return (
    <AppLayout>
      <h1 className="text-2xl font-bold mb-6">My Articles</h1>

      <div className="bg-white shadow rounded overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {mockData.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-3">{item.title}</td>
                <td className="p-3">{item.status}</td>
                <td className="p-3">
                  <Link
                    href={`/articles/${item.id}`}
                    className="text-blue-600 underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}

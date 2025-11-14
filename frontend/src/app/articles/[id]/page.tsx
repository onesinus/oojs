import AppLayout from "@/components/AppLayout";

export default function ArticleDetailPage({ params }: { params: { id: string } }) {
  return (
    <AppLayout>
      <h1 className="text-2xl font-bold mb-4">Article #{params.id}</h1>

      <div className="bg-white p-6 rounded shadow space-y-4 max-w-2xl">
        <div>
          <h2 className="font-semibold">Title</h2>
          <p>Deep Learning in Medicine</p>
        </div>

        <div>
          <h2 className="font-semibold">Status</h2>
          <p>Under Review</p>
        </div>

        <div>
          <h2 className="font-semibold">Abstract</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
            posuere erat a ante.
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Download PDF
        </button>
      </div>
    </AppLayout>
  );
}

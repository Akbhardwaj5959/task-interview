import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-semibold mb-4">MERN Test — UI Components</h1>

      <p className="mb-6 text-gray-600">Use the links below to open pages that demonstrate the upload, chat, and collection components. Ensure your backend is running and exposes the endpoints /upload, /chat, /collection and /health.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/upload" className="block p-4 border rounded hover:shadow">
          <h3 className="font-semibold">Upload</h3>
          <p className="text-sm text-gray-500">File picker + progress bar. POST /upload</p>
        </Link>

        <Link href="/chat" className="block p-4 border rounded hover:shadow">
          <h3 className="font-semibold">Chat</h3>
          <p className="text-sm text-gray-500">Chat UI with history. POST /chat</p>
        </Link>

        <Link href="/collection" className="block p-4 border rounded hover:shadow">
          <h3 className="font-semibold">Collection</h3>
          <p className="text-sm text-gray-500">List collections, refresh and delete. GET/DELETE /collection</p>
        </Link>
      </div>

      <div className="mt-8 text-sm text-gray-500">
        <p>Header and footer include a health badge that calls <code>/health</code> and shows green when healthy.</p>
      </div>
    </div>
  );
}

export default function Topbar() {
  return (
    <header className="h-14 border-b bg-white px-6 flex items-center justify-between shadow-sm">
      <div className="font-medium">Minimal Journal System</div>

      <div className="flex items-center gap-4">
        <button className="text-sm text-gray-600 hover:underline">My Profile</button>
        <button className="text-sm text-red-600 hover:underline">
          Logout
        </button>
      </div>
    </header>
  );
}

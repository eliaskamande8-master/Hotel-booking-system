import { rooms } from "@/data/rooms";
import RoomCard from "@/components/RoomCard";

export default function RoomsPage() {
  return (
    <section
      className="min-h-[calc(100vh-4rem)] bg-cover bg-center py-10 px-6"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600')",
      }}
    >
      <div className="max-w-6xl mx-auto bg-white/85 backdrop-blur-md rounded-2xl p-8 shadow-2xl">
        <h1 className="text-3xl font-extrabold text-gray-900">
          Explore Available Rooms
        </h1>
        <p className="text-gray-600 mt-2 mb-6">
          Discover your next comfortable stay.
        </p>

        <input
          type="text"
          placeholder="Search by room name..."
          className="w-full max-w-sm px-4 py-2.5 border border-gray-300 rounded-lg mb-8 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-white"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </section>
  );
}
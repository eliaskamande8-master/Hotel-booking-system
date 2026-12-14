import { rooms } from "@/data/rooms";
import RoomCard from "@/components/RoomCard";
import { Bed } from "lucide-react";

export default function RoomsPage() {
  const available = rooms.filter((r) => !r.occupied).length;
  const occupied = rooms.length - available;
  return (
    <section className="min-h-[calc(100vh-5rem)] bg-cover bg-center py-16 px-6"
      style={{ backgroundImage: "linear-gradient(rgba(88,28,135,0.85), rgba(190,24,93,0.75)), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600')" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center text-white mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3 flex items-center justify-center gap-3">
            <Bed className="w-10 h-10" /> Our Rooms
          </h1>
          <p className="text-lg text-gray-100">{available} available Â· {occupied} occupied</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
        </div>
      </div>
    </section>
  );
}

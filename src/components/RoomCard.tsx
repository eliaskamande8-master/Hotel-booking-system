import { Room } from "@/data/rooms";
import { Users, DollarSign, CheckCircle2, XCircle } from "lucide-react";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
      <div className="relative h-52 overflow-hidden">
        <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${room.occupied ? "bg-red-500" : "bg-green-500"} text-white`}>
          {room.occupied ? <XCircle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
          {room.occupied ? "Occupied" : "Available"}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-800 mb-3">{room.name}</h3>
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {room.capacity} guests</span>
          <span className="flex items-center gap-1 font-bold text-purple-700"><DollarSign className="w-4 h-4" /> {room.price}/night</span>
        </div>
        <button disabled={room.occupied} className={`w-full py-2 rounded-lg font-semibold transition ${room.occupied ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:opacity-90"}`}>
          {room.occupied ? "Unavailable" : "Book Now"}
        </button>
      </div>
    </div>
  );
}

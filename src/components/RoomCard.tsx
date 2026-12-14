import { Room } from "@/data/rooms";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold text-gray-900">{room.name}</h3>
        <p className="text-gray-600 text-sm mt-1">
          Capacity: {room.capacity} guests · ${room.price}/night
        </p>

        <span
          className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${
            room.occupied
              ? "bg-red-100 text-red-700"
              : "bg-sky-100 text-sky-700"
          }`}
        >
          {room.occupied ? "Occupied" : "Available"}
        </span>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <button
          disabled={room.occupied}
          className={`text-sm font-bold ${
            room.occupied
              ? "text-gray-400 cursor-not-allowed"
              : "text-sky-600 hover:text-sky-800"
          }`}
        >
          {room.occupied ? "Currently Booked" : "View details →"}
        </button>
      </div>
    </div>
  );
}
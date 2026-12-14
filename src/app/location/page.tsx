import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function LocationPage() {
  return (
    <section className="min-h-[calc(100vh-5rem)] bg-cover bg-center py-16 px-6"
      style={{ backgroundImage: "linear-gradient(rgba(13,148,136,0.85), rgba(30,64,175,0.8)), url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600')" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center text-white mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3 flex items-center justify-center gap-3">
            <MapPin className="w-10 h-10" /> Find Us
          </h1>
          <p className="text-lg">We're right on the beachfront</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/95 backdrop-blur rounded-2xl p-8 shadow-2xl space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-teal-500 to-blue-500"><MapPin className="w-6 h-6 text-white" /></div>
              <div><h3 className="font-bold text-gray-800">Address</h3><p className="text-gray-600">123 Ocean Drive, Malibu, CA 90210, USA</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500"><Phone className="w-6 h-6 text-white" /></div>
              <div><h3 className="font-bold text-gray-800">Phone</h3><p className="text-gray-600">+1 (555) 123-4567</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500"><Mail className="w-6 h-6 text-white" /></div>
              <div><h3 className="font-bold text-gray-800">Email</h3><p className="text-gray-600">stay@grandaurora.com</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-green-500 to-teal-500"><Clock className="w-6 h-6 text-white" /></div>
              <div><h3 className="font-bold text-gray-800">Reception</h3><p className="text-gray-600">Open 24/7 Â· Check-in from 2:00 PM</p></div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl min-h-[400px]">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-118.75%2C34.01%2C-118.65%2C34.06&layer=mapnik&marker=34.0356%2C-118.7000"
              className="w-full h-full min-h-[400px]"
              title="Hotel Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

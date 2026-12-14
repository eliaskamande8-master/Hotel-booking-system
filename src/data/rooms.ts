export type Room = {
  id: number; name: string; price: number; capacity: number; image: string; occupied: boolean;
};
export const rooms: Room[] = [
  { id: 1, name: "Deluxe Ocean View", price: 220, capacity: 2, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600", occupied: false },
  { id: 2, name: "Executive Suite", price: 350, capacity: 3, image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600", occupied: true },
  { id: 3, name: "Standard Twin", price: 120, capacity: 2, image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600", occupied: false },
  { id: 4, name: "Presidential Suite", price: 650, capacity: 4, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600", occupied: true },
  { id: 5, name: "Family Room", price: 180, capacity: 4, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600", occupied: false },
  { id: 6, name: "Couple's Retreat", price: 260, capacity: 2, image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600", occupied: false },
];

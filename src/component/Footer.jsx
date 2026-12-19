import { MapPin } from "lucide-react";
import { cafe } from "../Data/Cafe";

export default function Footer() {
  return (
    <footer className="bg-[#302116] text-amber-100 p-6 text-center">
      <h2 className="text-xl font-bold">{cafe.name}</h2>

      <p className="text-sm mt-2">{cafe.tagline}</p>

      <div className="flex items-center justify-center gap-2 mt-4 text-xs">
        <MapPin size={15} />
        {cafe.address}
      </div>

      <p className="text-xs mt-5 text-amber-300">
        Thank you for visiting us ❤️
      </p>
    </footer>
  );
}

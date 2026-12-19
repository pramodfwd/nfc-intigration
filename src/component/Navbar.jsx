import { Link } from "react-router-dom";
import { Coffee } from "lucide-react";
import { cafe } from "../Data/Cafe";

export default function Navbar() {
  return (
    <header className="bg-[#302116] text-white px-5 py-5">
      <div className="max-w-xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <Coffee size={30} className="text-amber-300" />

          <div>
            <h1 className="text-2xl font-bold">{cafe.name}</h1>
            <p className="text-xs tracking-[3px] text-amber-200">
              {cafe.subtitle}
            </p>
          </div>
        </Link>

        <Link
          to="/menu"
          className="text-sm border border-amber-200 rounded-full px-4 py-2"
        >
          Menu
        </Link>
      </div>
    </header>
  );
}

import { useState } from "react";
import { menuItems } from "../Data/Cafe";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { Link } from "react-router-dom";

export default function Menu() {
  const [category, setCategory] = useState("All");

  const categories = ["All", "Beverages", "Food"];

  const filteredItems =
    category === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-xl mx-auto px-5 py-8">
        <h2 className="text-3xl font-bold">Our Menu</h2>

        <p className="text-gray-500 mt-2">Explore the taste of Chaileela.</p>
        <a
          href="https://drive.google.com/file/d/1W2QYkjg0Wqb-kLlsTNl2rOo0puG4f1lz/view?usp=drivesdk"
          target="_blank"
          rel="noopener noreferrer"
        >
          Digital Menu PDF
        </a>
        <div className="flex gap-3 overflow-x-auto py-6">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-2 rounded-full whitespace-nowrap ${
                category === item
                  ? "bg-[#302116] text-white"
                  : "bg-amber-100 text-[#302116]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-5 rounded-2xl shadow-sm border border-amber-100 flex items-center gap-4"
            >
              <div className="text-4xl bg-amber-50 p-3 rounded-xl">
                {item.emoji}
              </div>

              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>

                <p className="text-sm text-gray-500 mt-1">{item.description}</p>

                <p className="font-bold text-amber-900 mt-2">₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

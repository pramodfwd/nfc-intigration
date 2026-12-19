import {
  Coffee,
  Utensils,
  BookOpen,
  Star,
  MessageCircle,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";

// import { Link } from "react-router-dom";
import { cafe } from "../Data/Cafe";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { useParams, Link } from "react-router-dom";
import { tableLinks } from "../Data/TableLinks";
import ReviewSuggestions from "../component/ReviewSuggestions";

function Home() {
  const { tableId } = useParams();

  const orderUrl = tableLinks[tableId?.toUpperCase()];

  const actions = [
    {
      title: "Order Food",
      description: "Explore our menu and place your order",
      icon: Utensils,
      url: orderUrl,
      color: "bg-amber-100",
    },
    {
      title: "Google Review",
      description: "Share your experience with us",
      icon: Star,
      url: cafe.googleReviewUrl,
      color: "bg-yellow-100",
    },
    {
      title: "Follow on Instagram",
      description: "Stay connected with Chaileela",
      icon: FaInstagram,
      url: cafe.instagramUrl,
      color: "bg-pink-100",
    },
    {
      title: "Share Feedback",
      description: "Tell us how we did",
      icon: MessageCircle,
      url: "/feedback",
      internal: true,
      color: "bg-green-100",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f5ef]">
      {/* <Navbar /> */}

      <header className="bg-[#050404] text-white px-5 py-8 text-center">
        <div className="flex justify-center mb-3">
          <Coffee size={42} className="text-amber-300" />
        </div>
        <div className="flex justify-center">
          <h1 className="text-3xl font-bold">{cafe.name}</h1>
          <p className="ml-1">®</p>
        </div>
        <p className="text-xs tracking-[4px] text-amber-200 mt-2">
          {cafe.subtitle}
        </p>
      </header>
      {/* <ReviewSuggestions /> */}
      <main className="max-w-md mx-auto px-5 py-7">
        <div className="text-center mb-7">
          <h2 className="text-2xl font-bold text-[#38271d]">
            Welcome to Chaileela!
          </h2>

          <p className="text-sm text-gray-600 mt-2">
            Good food. Great conversations.
          </p>

          {tableId && (
            <div className="inline-block mt-4 bg-amber-100 text-amber-900 px-5 py-2 rounded-full font-semibold">
              Your Table: {tableId.toUpperCase()}
            </div>
          )}
        </div>

        <div className="space-y-3">
          {actions.map((action) => {
            const Icon = action.icon;

            const disabled =
              !action.url ||
              (!action.internal && action.url.startsWith("YOUR_"));

            const content = (
              <div
                className={`flex items-center gap-4 p-4 rounded-2xl shadow-sm border border-[#eee5d8] bg-white ${
                  disabled ? "opacity-50" : "hover:shadow-md"
                }`}
              >
                <div className={`${action.color} p-3 rounded-xl`}>
                  <Icon size={25} className="text-[#553b29]" />
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-[#38271d]">{action.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {disabled ? "Link will be added soon" : action.description}
                  </p>
                </div>

                <ChevronRight size={20} className="text-gray-400" />
              </div>
            );

            if (disabled) {
              return <div key={action.title}>{content}</div>;
            }

            if (action.internal) {
              return (
                <Link key={action.title} to={action.url}>
                  {content}
                </Link>
              );
            }

            return (
              <a
                key={action.title}
                href={action.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content}
              </a>
            );
          })}
        </div>

        {!orderUrl && (
          <p className="text-center text-sm text-red-600 mt-5">
            Ordering link is not configured for this table yet.
          </p>
        )}

        <div className="flex items-center justify-center gap-2 mt-8 text-xs text-gray-500">
          <MapPin size={15} />
          {cafe.address}
        </div>
      </main>

      <footer className="bg-[#302116] text-amber-100 text-center p-5">
        <p className="font-semibold">{cafe.name}</p>
        <p className="text-xs mt-2">Thank you for visiting us ❤️</p>
      </footer>
    </div>
  );
}

export default Home;

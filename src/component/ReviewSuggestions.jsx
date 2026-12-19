import { useState } from "react";
import { Star, Copy, ExternalLink } from "lucide-react";
import { cafe } from "../Data/Cafe";

const suggestions = [
  {
    id: 1,
    text: "Agar aap best masala chai dhoond rahe hain, toh Chaileela zaroor visit karein. Unki chai aur snacks ka taste lajawab hai!",
  },
  {
    id: 2,
    text: "Bahut hi accha experience raha Chaileela mein. Quality bilkul top-notch hai aur staff bhi friendly hai. Zaroor visit karein",
  },
  {
    id: 3,
    text: "Mujhe Chaileela ka ambience aur food dono hi bahut pasand aaya. Agar aapko authentic Cafe chahiye, toh yeh jagah miss mat karein zaroor visit karein.",
  },
];

export default function ReviewSuggestions() {
  const [message, setMessage] = useState("");

  async function handleReview(review) {
    // Open Google while the original tap is still active.
    const googleTab = window.open(cafe.googleReviewUrl, "_blank");

    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(review);
        copied = true;
      }
    } catch (error) {
      copied = false;
    }

    // Fallback for browsers where Clipboard API is unavailable.
    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = review;
      textarea.style.position = "fixed";
      textarea.style.left = "0";
      textarea.style.top = "0";
      textarea.style.opacity = "1";
      textarea.style.zIndex = "99999";

      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();

      try {
        copied = document.execCommand("copy");
        console.log("🚀 ~ handleReview ~ copied:", copied);
      } catch (error) {
        copied = false;
      }

      if (!copied) {
        setMessage("Please copy the selected text manually.");
      }

      textarea.remove();
    }

    setMessage(
      copied
        ? "Review copied! Paste it on Google."
        : "Automatic copy unavailable. Please copy manually.",
    );

    if (!googleTab) {
      setMessage(
        "Google popup blocked. Allow popups or use Direct Google Review.",
      );
    }
  }

  return (
    <section className="mt-8">
      <div className="text-center mb-5">
        <h2 className="text-xl font-bold">⭐ Share Your Experience</h2>
        <p className="text-sm text-gray-500 mt-2">
          Choose a suggestion and personalize it with your experience.
        </p>
      </div>

      <div className="space-y-3">
        {suggestions.map((review) => (
          <div
            key={review.id}
            className="bg-white border rounded-2xl p-4 shadow-sm"
          >
            <p className="text-sm text-gray-700 leading-6">{review.text}</p>

            <button
              onClick={() => handleReview(review.text)}
              className="flex items-center gap-2 text-blue-600
              font-semibold text-sm mt-4"
            >
              <Copy size={17} />
              Tap to Copy & Open Google
              <ExternalLink size={15} />
            </button>
          </div>
        ))}
      </div>

      {message && (
        <p className="text-center text-sm font-semibold mt-4 text-green-700">
          {message}
        </p>
      )}

      <a
        href={cafe.googleReviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center bg-blue-600 text-white
        font-bold rounded-xl py-4 mt-5"
      >
        ⭐ Direct Google Review
      </a>
    </section>
  );
}

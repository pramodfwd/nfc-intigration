import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function Feedback() {
  const [form, setForm] = useState({
    rating: 5,
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.message.trim()) return;

    // Temporary frontend-only submission.
    console.log("Customer feedback:", form);

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-xl mx-auto px-5 py-10">
        <h2 className="text-3xl font-bold">Your Feedback</h2>

        <p className="text-gray-500 mt-2">Your suggestions help us improve.</p>

        {submitted ? (
          <div className="bg-white rounded-2xl p-8 mt-8 text-center shadow-sm">
            <CheckCircle size={55} className="text-green-600 mx-auto" />

            <h3 className="text-xl font-bold mt-4">Thank You!</h3>

            <p className="text-gray-500 mt-2">We appreciate your feedback.</p>

            <button
              onClick={() => {
                setForm({ rating: 5, message: "" });
                setSubmitted(false);
              }}
              className="mt-6 bg-[#302116] text-white px-6 py-3 rounded-xl"
            >
              Submit Another
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 mt-8 shadow-sm space-y-6"
          >
            <div>
              <label className="font-semibold">How was your experience?</label>

              <div className="flex gap-3 mt-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setForm({ ...form, rating: star })}
                    className="text-3xl"
                    aria-label={`Rate ${star} stars`}
                  >
                    <span
                      className={
                        star <= form.rating ? "text-amber-400" : "text-gray-300"
                      }
                    >
                      ★
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="font-semibold">
                Your suggestions
              </label>

              <textarea
                id="message"
                required
                rows="5"
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                placeholder="Tell us about your experience..."
                className="w-full border border-gray-200 rounded-xl p-4 mt-3 outline-none focus:ring-2 focus:ring-amber-300"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#302116] text-white rounded-xl p-4 flex items-center justify-center gap-2"
            >
              Submit Feedback
              <Send size={18} />
            </button>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}

import { useState } from "react";
import Navbar from "./Navbar";
import { NavLink } from "react-router-dom";


const Contact = () => {
  const [form, setform] = useState({ name: "", email: "", subject: "", message: "" });

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };
  
  
  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/complaint`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        alert("complaint submitted successfully!");
      } else {
        alert("❌ " + data.error);
      }
    } catch (err) {
      console.error(err);
    }
     setform({ name: "", email: "", subject: "", message: "" });
  };


  return (
    <div>
      <Navbar />
      <div className="font-sans">
        {/* Header */}
        <section className="relative pt-28 pb-20 text-center text-white">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-linear-to-r from-orange-600 via-orange-500 to-orange-400"></div>
          {/* Dark overlay for contrast */}
          <div className="absolute inset-0 bg-black/20"></div>

          {/* Content */}
          <div className="relative z-10 px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Contact <span className="drop-shadow-lg">GoTrip</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/90 leading-relaxed">
              Let’s connect and plan your next unforgettable journey together.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-orange-50">
          <div className="max-w-7xl mx-auto px-3 md:px-5 lg:px-6 py-24">
            <div className="grid md:grid-cols-2 gap-24 items-start">
              {/* Left Content */}
              <div className="pr-0 md:pr-20">
                <h2 className="text-3xl font-bold mb-6">
                  Get In <span className="text-primary">Touch</span>
                </h2>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  GoTrip is built for travelers who value clarity, comfort, and
                  confidence. If you have questions about destinations, trip
                  planning, or need support, we’re always here to help.
                </p>

                <p className="text-gray-700 mb-10 leading-relaxed">
                  Our team usually responds within 24 hours. Reach out and let
                  us take the stress out of your travel planning.
                </p>

                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-primary">
                    <h4 className="font-semibold text-primary">Email</h4>
                    <p className="text-gray-600 text-sm">support@gotrip.com</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-primary">
                    <h4 className="font-semibold text-primary">Phone</h4>
                    <p className="text-gray-600 text-sm">+91 90000 00000</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-primary">
                    <h4 className="font-semibold text-primary">Location</h4>
                    <p className="text-gray-600 text-sm">
                      India • Serving worldwide
                    </p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="relative">
                <div className="absolute -top-6 -left-6 h-full w-full rounded-2xl bg-linear-to-br from-primary to-secondary opacity-30"></div>

                <form className="relative bg-white shadow-xl rounded-2xl p-10 space-y-6" onSubmit={handlesubmit}>
                  <h3 className="text-2xl font-semibold mb-2">
                    Send a Message
                  </h3>
                  <p className="text-sm text-gray-600 mb-6">
                    We’d love to hear from you.
                  </p>

                  <div>
                    <label className="text-sm text-gray-600">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handlechange}
                      placeholder="Your name"
                      className="w-full mt-1 border border-orange-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-600">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handlechange}
                      placeholder="you@example.com"
                      className="w-full mt-1 border border-orange-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-600">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handlechange}
                      placeholder="Trip inquiry / Support"
                      className="w-full mt-1 border border-orange-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-600">Message</label>
                    <textarea
                      rows="4"
                      name="message"
                      value={form.message}
                      onChange={handlechange}
                      placeholder="Write your message..."
                      className="w-full mt-1 border border-orange-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit" 
                    className="w-full bg-primary hover:bg-secondary transition text-white font-semibold py-3 rounded-full"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-20 text-center text-white overflow-hidden">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-linear-to-r from-orange-600 via-orange-500 to-orange-400"></div>

          {/* Dark overlay for contrast */}
          <div className="absolute inset-0 bg-black/25"></div>

          {/* Soft accent blur (optional but premium) */}
          <div className="absolute -top-24 -right-24 h-96 w-96 bg-white/10 rounded-full blur-3xl"></div>

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
              Ready for Your Next{" "}
              <span className="drop-shadow-lg">Adventure?</span>
            </h2>

            <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
              Discover hand-picked destinations, plan smarter trips, and travel
              stress-free with GoTrip.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-orange-600 px-10 py-4 rounded-full font-semibold shadow-lg hover:bg-orange-100 transition">
                <NavLink to="/trips">Explore Trips</NavLink>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;

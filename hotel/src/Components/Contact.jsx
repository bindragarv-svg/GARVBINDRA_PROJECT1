import { useState } from "react";
import Navbar from "./Navbar";
import {
  IoCallOutline,
  IoTimeOutline,
  IoSend,
} from "react-icons/io5";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.subject ||
      !form.message
    ) {
      alert("Please fill all fields.");
      return;
    }

    alert("Message Sent Successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen ">

        <section className="bg-[#0B1B2B] text-emerald-950 pt-32 pb-20 bg-lime-700">
          <div className="max-w-7xl mx-auto px-5 text-center ">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Contact Us
            </h1>

            <p className="text-emerald-950 max-w-2xl mx-auto">              For any Inquiry <br/>
              Thanks for visiting site
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 py-16 grid lg:grid-cols-2 gap-12"
        style={{backgroundColor:"blanchedalmond"}}>

          <div>
            <h2 className="text-3xl font-bold text-[#0B1B2B] mb-8">
              Get In Touch
            </h2>

            <div className="space-y-8">

              
              <div className="flex gap-5">
                <div className="bg-orange-600 text-white p-4 rounded-full h-fit">
                  <IoCallOutline size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <p className="text-gray-600">
                    943 XXX XXXX
                  </p>
                </div>
              </div>

                <div className="flex gap-5">
                <div className="bg-orange-600 text-white p-4 rounded-full h-fit">
                  <IoTimeOutline size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Working Hours
                  </h3>

                  <p className="text-gray-600">
                    Monday - Sunday
                    <br />
                    24 × 7 Customer Support
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 border border-black"
          style={{backgroundColor:"beige"}}>

            <h2 className="text-2xl font-bold text-[#0B1B2B] mb-6">
              Send Us A Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5  "
            >

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border border-black rounded-lg p-3 outline-none focus:border-[#C9973F]"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="w-full border border-black rounded-lg p-3 outline-none focus:border-[#C9973F]"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full border border-black rounded-lg p-3 outline-none focus:border-black"
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                className="w-full border border-black rounded-lg p-3 resize-none outline-none focus:border-[#C9973F]"
              />

              <button
                type="submit"
                className="flex items-center gap-2 bg-orange-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition-all duration-300
                border border-black "
              >
                <IoSend size={20} />
                Send 
              </button>

            </form>

          </div>
        </section>
      
      </div>
    </>
  );
}
"use client";
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { contactInfo } from "@/lib/data";
import { FiCopy, FiCheck } from "react-icons/fi";

const Contact = () => {
  const [toast, setToast] = useState(null); // { type: "success" | "error", message: string }
  const [isHydrated, setIsHydrated] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const formRef = useRef();
  const [form, setForm] = useState({ lname: "", fname: "", phone: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 6000);
  };

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fname.trim()) newErrors.fname = "First name is required";
    if (!form.lname.trim()) newErrors.lname = "Last name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Invalid email address";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast("error", "Please fill in all required fields.");
      return;
    }
    setLoading(true);
    emailjs
      .send(
        "service_mvi9mno",
        "template_y5br64o",
        {
          name: form.fname + " " + form.lname,
          from_name: form.fname + " " + form.lname,
          to_name: "Nermeen",
          from_email: form.email,
          to_email: "nermen.morgan99@gmail.com",
          phone: form.phone,
          message: form.message,
        },
        "9eAZ_3ZM7zvYr7ULU"
      )
      .then(
        () => {
          setLoading(false);
          setForm({ lname: "", fname: "", email: "", phone: "", message: "" });
          setErrors({});
          showToast("success", "Message received! I'll be in touch soon.");
        },
        (error) => {
          setLoading(false);
          console.error(error);
          showToast("error", "Something went wrong. Please try again or email directly.");
        }
      );
  };

  return (
    <section id="contact" className="py-10 md:py-14 border-b border-[#e7e2d9]/70 relative">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-50 max-w-sm p-4 rounded bg-white border shadow-[4px_4px_0px_#1c1917] flex items-start gap-3 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 ${
            toast.type === "success" ? "border-[#d9532f]" : "border-red-600"
          }`}
        >
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
              toast.type === "success" ? "bg-[#d9532f] text-white" : "bg-red-600 text-white"
            }`}
          >
            {toast.type === "success" ? "✓" : "!"}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-stone-900 font-serif">
              {toast.type === "success" ? "Message Sent" : "Notice"}
            </p>
            <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
              {toast.message}
            </p>
          </div>
          <button
            onClick={() => setToast(null)}
            className="text-stone-400 hover:text-stone-700 text-lg leading-none p-0.5 -mt-0.5"
            aria-label="Close notification"
          >
            &times;
          </button>
        </div>
      )}

      <div className="container mx-auto">
        <div className="text-center mb-2">
          <span className="editorial-tag">Let&apos;s Connect</span>
        </div>
        <h2 className="h2 text-center mb-6 md:mb-8 text-stone-900">Contact</h2>

        <div className="flex flex-col xl:flex-row gap-10 max-w-6xl mx-auto">
          {/* Form */}
          <div className="flex-1">
            <form
              method="post"
              onSubmit={handleSubmit}
              ref={formRef}
              className="p-8 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9] flex flex-col gap-4"
              noValidate
            >
              <h3 className="font-serif text-2xl font-medium text-stone-900 mb-1">
                Start a conversation
              </h3>
              <p className="text-stone-500 text-sm mb-2 font-mono">
                Tell me what you&apos;re trying to build. I read every message and reply within 24 hours.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fname" className="block text-xs font-mono font-medium text-stone-700 mb-1">First name *</label>
                  <input
                    id="fname"
                    name="fname"
                    onChange={handleChange}
                    value={form.fname}
                    type="text"
                    placeholder="First name"
                    className="w-full px-3.5 py-2.5 bg-[#fcfbf9] border border-[#e7e2d9] rounded text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#d9532f] focus:outline-none"
                    aria-invalid={!!errors.fname}
                    aria-describedby={errors.fname ? "fname-error" : undefined}
                  />
                  {errors.fname && <p id="fname-error" className="text-[#b83d1c] text-xs mt-1 font-mono">{errors.fname}</p>}
                </div>

                <div>
                  <label htmlFor="lname" className="block text-xs font-mono font-medium text-stone-700 mb-1">Last name *</label>
                  <input
                    id="lname"
                    name="lname"
                    onChange={handleChange}
                    value={form.lname}
                    type="text"
                    placeholder="Last name"
                    className="w-full px-3.5 py-2.5 bg-[#fcfbf9] border border-[#e7e2d9] rounded text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#d9532f] focus:outline-none"
                    aria-invalid={!!errors.lname}
                    aria-describedby={errors.lname ? "lname-error" : undefined}
                  />
                  {errors.lname && <p id="lname-error" className="text-[#b83d1c] text-xs mt-1 font-mono">{errors.lname}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono font-medium text-stone-700 mb-1">Email *</label>
                  <input
                    id="email"
                    name="email"
                    onChange={handleChange}
                    value={form.email}
                    type="email"
                    placeholder="Email"
                    className="w-full px-3.5 py-2.5 bg-[#fcfbf9] border border-[#e7e2d9] rounded text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#d9532f] focus:outline-none"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && <p id="email-error" className="text-[#b83d1c] text-xs mt-1 font-mono">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-mono font-medium text-stone-700 mb-1">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    onChange={handleChange}
                    value={form.phone}
                    type="tel"
                    placeholder="Phone number"
                    className="w-full px-3.5 py-2.5 bg-[#fcfbf9] border border-[#e7e2d9] rounded text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#d9532f] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono font-medium text-stone-700 mb-1">Message *</label>
                <textarea
                  id="message"
                  onChange={handleChange}
                  name="message"
                  value={form.message}
                  rows={4}
                  className="w-full px-3.5 py-2.5 bg-[#fcfbf9] border border-[#e7e2d9] rounded text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#d9532f] focus:outline-none"
                  placeholder="Tell me about your project or consultation request..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && <p id="message-error" className="text-[#b83d1c] text-xs mt-1 font-mono">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading || !isHydrated}
                className="btn-terracotta px-6 py-3 text-sm font-medium w-fit disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send message →"}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="flex-1 flex items-center xl:justify-end">
            <ul className="flex flex-col gap-6 w-full">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-center justify-between p-4 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded bg-[#f5f1ea] border border-[#e7e2d9] flex items-center justify-center text-lg text-[#d9532f] flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-stone-400 text-xs font-mono uppercase tracking-wider mb-0.5">{item.title}</p>
                      <h3 className="text-sm font-medium text-stone-800">{item.des}</h3>
                    </div>
                  </div>
                  {item.title !== "Address" && (
                    <button
                      onClick={() => handleCopy(item.des, item.title)}
                      className="text-stone-400 hover:text-stone-700 p-2 text-xs font-mono"
                      title={`Copy ${item.title}`}
                      aria-label={`Copy ${item.title}`}
                    >
                      {copiedKey === item.title ? (
                        <span className="text-emerald-600 flex items-center gap-1 text-[10px]">
                          <FiCheck /> Copied
                        </span>
                      ) : (
                        <FiCopy className="text-base" />
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactInfo } from "@/lib/data";
import CustomModal from "@/components/Modal";

const Contact = () => {
  const [open, setOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);
  const formRef = useRef();
  const [form, setForm] = useState({ lname: "", fname: "", phone: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleClose = () => setOpen(false);
  const handleErrorClose = () => setErrorOpen(false);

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
    if (!validate()) return;
    setLoading(true);
    emailjs
      .send("service_m3hrc8c", "template_y17rbse", {
        from_name: form.fname + " " + form.lname,
        to_name: "Nermeen",
        from_email: form.email,
        to_email: "nermen.morgan99@gmail.com",
        phone: form.phone,
        message: form.message,
      }, "Dfe5VG7z0Gur6dA6j")
      .then(() => {
        setOpen(true);
        setLoading(false);
        setForm({ lname: "", fname: "", email: "", phone: "", message: "" });
        setErrors({});
      }, (error) => {
        setLoading(false);
        console.log(error);
        setErrorOpen(true);
      });
  };

  return (
    <section id="contact" className="py-20">
      <CustomModal
        handleClose={handleClose}
        open={open}
        body={
          <div className="flex flex-col justify-center items-center gap-4">
            <p className="text-[#22d3ee] text-xl font-semibold text-center">Message received! I'll be in touch soon.</p>
            <button onClick={handleClose} className="btn-cyan px-6 py-2 rounded-lg font-semibold text-sm">Close</button>
          </div>
        }
      />
      <CustomModal
        handleClose={handleErrorClose}
        open={errorOpen}
        body={
          <div className="flex flex-col justify-center items-center gap-4">
            <p className="text-gray-900 text-xl font-semibold text-center">Something went wrong. Please try again.</p>
            <button onClick={handleErrorClose} className="btn-cyan px-6 py-2 rounded-lg font-semibold text-sm">Close</button>
          </div>
        }
      />
      <div className="container mx-auto">
        <div className="text-center mb-3"><span className="section-badge">Let&apos;s Connect</span></div>
        <h2 className="h2 text-center mb-12 text-white">Contact</h2>
        <div className="flex flex-col xl:flex-row gap-10 max-w-6xl mx-auto">
          <div className="flex-1">
            <form onSubmit={handleSubmit} ref={formRef} className="glass-card flex flex-col gap-4 p-8" noValidate>
              <h3 className="text-xl text-[#22d3ee] font-semibold mb-1">Let&apos;s work together</h3>
              <p className="text-white/45 text-sm mb-2">Have a project in mind? I&apos;d love to hear about it.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fname" className="sr-only">First name</label>
                  <Input id="fname" name="fname" onChange={handleChange} value={form.fname} type="text" placeholder="First name"
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg"
                    aria-invalid={!!errors.fname} aria-describedby={errors.fname ? "fname-error" : undefined} />
                  {errors.fname && <p id="fname-error" className="text-red-400 text-xs mt-1">{errors.fname}</p>}
                </div>
                <div>
                  <label htmlFor="lname" className="sr-only">Last name</label>
                  <Input id="lname" name="lname" onChange={handleChange} value={form.lname} type="text" placeholder="Last name"
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg"
                    aria-invalid={!!errors.lname} aria-describedby={errors.lname ? "lname-error" : undefined} />
                  {errors.lname && <p id="lname-error" className="text-red-400 text-xs mt-1">{errors.lname}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Email</label>
                  <Input id="email" name="email" onChange={handleChange} value={form.email} type="email" placeholder="Email"
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg"
                    aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
                  {errors.email && <p id="email-error" className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">Phone number</label>
                  <Input id="phone" name="phone" onChange={handleChange} value={form.phone} type="tel" placeholder="Phone number"
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg" />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <Textarea id="message" onChange={handleChange} name="message" value={form.message}
                  className="h-32 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg"
                  placeholder="Tell me about your project..."
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
                {errors.message && <p id="message-error" className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>
              <button type="submit" disabled={loading} className="btn-cyan px-6 py-3 rounded-lg font-semibold text-sm w-fit disabled:opacity-60">
                {loading ? "Sending..." : "Send message →"}
              </button>
            </form>
          </div>
          <div className="flex-1 flex items-center xl:justify-end">
            <ul className="flex flex-col gap-6 w-full">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-center gap-5">
                  <div className="w-14 h-14 glass-card flex items-center justify-center text-xl text-[#22d3ee] flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white/35 text-xs uppercase tracking-wider mb-1">{item.title}</p>
                    <h3 className="text-sm font-medium text-white">{item.des}</h3>
                  </div>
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

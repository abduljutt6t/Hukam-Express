import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { BsWhatsapp } from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="relative bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative container mx-auto py-12 px-4 text-white grid md:grid-cols-4 gap-8">

        {/* Logo + Tag */}
        <div>
          <div className="flex items-center gap-2">
            <img src="/logo.webp" className="w-15 rounded-2xl" alt="Logo " />
            <h2 className="text-xl font-bold">حکم ایکسپریس</h2>
          </div>

          <p className="mt-3 text-orange-500 font-bold text-lg">
            آپ کا حکم … ہم حاضر!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-xl">Quick Links</h3>
          <ul className="space-y-2 mt-3 text-gray-300">
            <li><a href="#">Services</a></li>
            <li><a href="#">How It Works</a></li>
            <li><a href="#">Order Now</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-xl">Contact Us</h3>
          <ul className="space-y-2 mt-3 text-gray-300">
            <li>WhatsApp: +923211249811</li>
            <li>Phone: +923211249811</li>
            <li>juttexpress@gmail.com</li>
          </ul>
          <div className="flex gap-4 mt-4 text-xl">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><BsWhatsapp /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTiktok /></a>
          </div>
        </div>

        {/* Register */}
        <div>
          <h3 className="font-bold text-xl">Register Your Store</h3>
          <ul className="space-y-2 mt-3 text-gray-300">
            <li><a href="#">jutt.com</a></li>
            <li><a href="#">Become Rider</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-4 text-center text-gray-400 text-sm">
        ©2025 HukamExpress.com — Shop Anything. Delivered Instantly
      </div>
    </footer>
  );
}

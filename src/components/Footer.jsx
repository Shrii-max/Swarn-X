import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white text-[#0f1111] mt-10 border-t">

      <div className="max-w-[1400px] mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo Section */}
        <div>
          <h2 className="text-2xl font-bold">
            Swarn <span className="text-orange-400">X</span>
          </h2>
          <p className="mt-3 text-gray-600 leading-relaxed">
            Your smart grocery partner designed for student budgets
            and smart shopping.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-[#0f1111] mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li className="hover:text-orange-400 cursor-pointer transition">
              About Us
            </li>
            <li className="hover:text-orange-400 cursor-pointer transition">
              How It Works
            </li>
            <li className="hover:text-orange-400 cursor-pointer transition">
              Student Discounts
            </li>
            <li className="hover:text-orange-400 cursor-pointer transition">
              Delivery Areas
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-[#0f1111] mb-3">
            Support
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li className="hover:text-orange-400 cursor-pointer transition">
              Help Center
            </li>
            <li className="hover:text-orange-400 cursor-pointer transition">
              Contact Us
            </li>
            <li className="hover:text-orange-400 cursor-pointer transition">
              Track Order
            </li>
            <li className="hover:text-orange-400 cursor-pointer transition">
              Returns
            </li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-lg font-semibold text-[#0f1111] mb-3">
            Student Features
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li>🎓 Budget Tracking</li>
            <li>🤖 AI Recommendations</li>
            <li>💰 Special Deals</li>
            <li>⚡ Quick Delivery</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center border-t py-4 text-gray-600">
        Made with ❤️ by
        <span className="text-orange-400 font-semibold">
          {" "}Sneha & Shriram
        </span>
      </div>

    </footer>
  );
};

export default Footer;
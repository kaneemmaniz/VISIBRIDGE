import React from "react";

export default function ContactInfo() {
  return (
    <div className="flex flex-col justify-start space-y-12 pt-32 md:pt-40 pr-8 md:pr-32">
      <div>
        <h2 className="text-2xl font-bold mb-2 text-gray-300">Support</h2>
        <p className="text-gray-600 mb-1">Our friendly team is here to help.</p>
        <a href="mailto:support@sans.com" className="text-blue-600">support@sans.com</a>
      </div>
      <hr className="my-2 border-gray-200" />
      <div>
        <h2 className="text-2xl font-bold mb-2 text-gray-300">Sales</h2>
        <p className="text-gray-600 mb-1">Questions or queries? Get in touch!</p>
        <a href="mailto:hellosansbrothers@gmail.com" className="text-blue-600">hellosansbrothers@gmail.com</a>
      </div>
      <hr className="my-2 border-gray-200" />
      <div>
        <h2 className="text-2xl font-bold mb-2 text-gray-300">Phone</h2>
        <p className="text-gray-600 mb-1">Mon-Fri from 8am to 5pm.</p>
        <a href="tel:+14353457655" className="text-blue-600">+1 (435) 345-7655</a>
      </div>
    </div>
  );
}

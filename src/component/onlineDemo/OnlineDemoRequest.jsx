import React, { useState } from "react";

export default function OnlineDemoRequest() {
  const [formData, setFormData] = useState({
    product: "",
    name: "",
    company: "",
    number: "",
    email: "",
    city: "",
    country: "",
    comments: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setFormData({
      product: "",
      name: "",
      company: "",
      number: "",
      email: "",
      city: "",
      country: "",
      comments: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Demo request submitted successfully!");
    console.log(formData);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 py-12 px-6">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-6xl">
        <h1 className="text-3xl font-bold text-center mb-4 text-gray-800">
          Online Demo Request
        </h1>
        <p className="text-center text-orange-600 mb-10 text-lg">
          Please fill out the form below, and our experts will get in touch with you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Demo For */}
          <div>
            <label className="block font-semibold mb-2 text-xl">Demo For</label>
            <p className="text-sm text-red-500 mb-3">
              Please Select Product For Demo.
            </p>
            <div className="bg-indigo-900 text-white rounded-xl p-6 flex flex-wrap items-center gap-4">
              <label className="flex items-center space-x-2">
                <input type="radio" defaultChecked className="w-5 h-5" />
                <span>Product</span>
              </label>
              <select
                name="product"
                value={formData.product}
                onChange={handleChange}
                className="text-black px-4 py-3 rounded-lg w-1/2 outline-none text-lg"
                required
              >
                <option value="">--Select--</option>
                <option value="Product A">Product A</option>
                <option value="Product B">Product B</option>
                <option value="Product C">Product C</option>
              </select>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="font-semibold text-xl mb-3">Contact Information</h2>
            <p className="text-sm text-gray-500 mb-4">
              All <span className="text-red-500">*</span> fields are mandatory.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Enter Your Name *"
                value={formData.name}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 text-lg w-full"
                required
              />
              <input
                type="text"
                name="company"
                placeholder="Enter Your Company *"
                value={formData.company}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 text-lg w-full"
                required
              />
              <input
                type="tel"
                name="number"
                placeholder="Enter Your Number *"
                value={formData.number}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 text-lg w-full"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email *"
                value={formData.email}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 text-lg w-full"
                required
              />
            </div>
          </div>

          {/* Contact Address */}
          <div>
            <h2 className="font-semibold text-xl mb-3">Contact Address</h2>
            <div className="grid grid-cols-2 gap-6 mb-4">
              <input
                type="text"
                name="city"
                placeholder="Enter Your City *"
                value={formData.city}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 text-lg w-full"
                required
              />
              <input
                type="text"
                name="country"
                placeholder="Enter Your Country *"
                value={formData.country}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 text-lg w-full"
                required
              />
            </div>

            <textarea
              name="comments"
              placeholder="Enter Your Comments"
              value={formData.comments}
              onChange={handleChange}
              className="border rounded-lg px-4 py-3 text-lg w-full h-40 resize-none"
            ></textarea>
          </div>

          {/* Captcha & Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="border rounded-lg px-8 py-5 text-gray-500 bg-gray-100 text-lg">
              I'm not a robot ☐
            </div>

            <div className="space-x-5">
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold text-lg"
              >
                Send Request
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="bg-orange-400 hover:bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold text-lg"
              >
                Reset
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}


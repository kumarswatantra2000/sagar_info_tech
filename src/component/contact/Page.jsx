import OfficeLocations from "../../homepage/OfficeLocations/Page";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col lg:flex-row gap-6">
      {/* ---------- Left Side: Sales Enquiry Form ---------- */}
      <div className="w-full lg:w-2/3 bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-semibold text-center mb-2">
          We Would be Pleased to Discuss
        </h2>
        <p className="text-center text-sm text-orange-500 mb-6">
          Any query you have in mind...
        </p>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name / Company */}
          <div>
            <label className="text-sm">Name*</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              placeholder="Name"
            />
          </div>
          <div>
            <label className="text-sm">Company Name</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              placeholder="Company Name"
            />
          </div>

          {/* City / Country */}
          <div>
            <label className="text-sm">City</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              placeholder="City"
            />
          </div>
          <div>
            <label className="text-sm">Country*</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              placeholder="Country"
            />
          </div>

          {/* Phone / Email */}
          <div>
            <label className="text-sm">Phone No*</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              placeholder="Phone Number"
            />
          </div>
          <div>
            <label className="text-sm">Email ID*</label>
            <input
              type="email"
              className="w-full border p-2 rounded"
              placeholder="Email ID"
            />
          </div>

          {/* Products / Services */}
          <div>
            <label className="text-sm">Products</label>
            <select className="w-full border p-2 rounded">
              <option>--Select--</option>
            </select>
          </div>
          <div>
            <label className="text-sm">Services</label>
            <select className="w-full border p-2 rounded">
              <option>--Select--</option>
            </select>
          </div>

          {/* Message */}
          <div className="md:col-span-2">
            <label className="text-sm">Enter message</label>
            <textarea
              className="w-full border p-2 rounded"
              rows="3"
              placeholder="Write your message..."
            />
          </div>

          {/* Terms Checkbox */}
          <div className="md:col-span-2 flex items-center space-x-2 text-sm">
            <input type="checkbox" />
            <span>I accept all Terms & Conditions.</span>
          </div>

          {/* Buttons */}
          <div className="md:col-span-2 flex justify-between items-center">
            <div className="flex items-center space-x-2 text-sm">
              <input type="checkbox" />
              <span>I'm not a robot</span>
            </div>
            <div className="space-x-3">
              <button
                type="submit"
                className="bg-orange-500 text-white px-4 py-2 rounded"
              >
                Send Request
              </button>
              <button
                type="reset"
                className="bg-gray-300 text-black px-4 py-2 rounded"
              >
                Reset
              </button>
            </div>
          </div>
        </form>

        {/* Existing Client Support */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">Existing Client Support</p>
          <button className="mt-2 bg-orange-500 text-white px-4 py-2 rounded">
            Client Support
          </button>
        </div>
      </div>

      {/* ---------- Right Side: Contact Details ---------- */}
      <div className="w-full lg:w-1/3 flex flex-col gap-4">
        {/* Head Office */}
        <div className="border rounded-xl p-4 shadow-sm bg-white">
          <h3 className="font-semibold mb-2">Head Office</h3>
          <p className="text-sm text-gray-700">
            Sagar Informatics Private Limited,
            <br />
            306, Third Floor, Tower A1, Corporate Park, Sector 142,
            <br />
            Noida, Uttar Pradesh – 201 301
          </p>
          <p className="text-blue-600 text-sm mt-1">+0120-4328902</p>
        </div>

        {/* US Office */}
        <div className="border rounded-xl p-4 shadow-sm bg-white">
          <h3 className="font-semibold mb-2">US Office</h3>
          <p className="text-sm text-gray-700">
            100 E Pine, STE 110 Orlando
            <br />
            FL 32801 USA
          </p>
          <p className="text-blue-600 text-sm mt-1">+1 407 9001265</p>
        </div>

        {/* UK Office */}
        <div className="border rounded-xl p-4 shadow-sm bg-white">
          <h3 className="font-semibold mb-2">UK Office</h3>
          <p className="text-sm text-gray-700">
            Perranzur Business Center, Truro,
            <br />
            Cornwall, TR4 8PN, United Kingdom
          </p>
          <p className="text-blue-600 text-sm mt-1">+44 781 4510424</p>
        </div>

        {/* Technical Support */}
        <div className="border rounded-xl p-4 shadow-sm bg-white">
          <h3 className="font-semibold mb-2">Technical Support</h3>
          <p className="text-sm text-gray-600">Phone: +0120-4328902</p>
          <p className="text-blue-600 text-sm">support@sagarinfotech.com</p>
        </div>

        {/* Sales and Marketing */}
        <div className="border rounded-xl p-4 shadow-sm bg-white">
          <h3 className="font-semibold mb-2">Sales and Marketing</h3>
          <p className="text-sm text-gray-600">
            +91-9311746789, +91-9311733772
          </p>
          <p className="text-blue-600 text-sm">sales@sagarinfotech.com</p>
        </div>
      </div>
    </div>
  );
};
<>
  <OfficeLocations />
</>
export default Contact;


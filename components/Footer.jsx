'use client';

export default function Footer() {
  return (
    <footer className="bg-[#fff4db] text-gray-800 text-sm pt-10 pb-5 border-t border-yellow-300">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo and Contact Info */}
        <div>
          <h1 className="text-center text-2xl font-bold mb-2">
            <span className="text-yellow-400">TAVVA'S</span>{' '}
            <span className="text-red-600">Mart</span>
          </h1>
          <p className=" text-center mb-4 text-xs">Big Packs, Big Profits</p>

          <div className="text-xs space-y-1">
            <p className="text-center mt-2">
              <span className="font-semibold">Contact Us</span><br />
            </p>
            <p className="text-center"><span>Whatsapp:</span> xxxxxxx
            <span>Phone:</span> xxxxxxxxxxxx</p>
            <p className="text-center"><span >Email:</span> xxxxxx@tavvasmart.com</p>
            <p className="text-center mt-2">
              <span className="font-semibold">Our Address:</span><br />
              Rajahmundry, Andhra Pradesh, 533101
            </p>
          </div>
        </div>

        {/* All Category */}
        <div>
          <h3 className="font-semibold mb-2">All Category</h3>
          <ul className="space-y-1 text-xs">
            <li>Biscuits & Cookies</li>
            <li>Chocolates</li>
            <li>Chips & Crisps</li>
            <li>Namkeen</li>
            <li>Soft Drinks</li>
            <li>Energy Drinks</li>
          </ul>
        </div>

        {/* Help & Support */}
        <div>
          <h3 className="font-semibold mb-2">Help & Support</h3>
          <ul className="space-y-1 text-xs">
            <li>About Us</li>
            <li>FAQ</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>E-waste Policy</li>
            <li>Cancellation & Return Policy</li>
            <li>Shipping & Delivery Policy</li>
          </ul>
        </div>

        {/* Customer Account */}
        <div>
          <h3 className="font-semibold mb-2">Customer Account</h3>
          <ul className="space-y-1 text-xs">
            <li>My Account</li>
            <li>My Orders</li>
            <li>Wishlist</li>
            <li>Delivery Addresses</li>
          </ul>
        </div>
      </div>

      <div className="mt-20 mb-0 border-t border-yellow-300 bg-yellow-400 h-6 w-full"></div>
    </footer>
  );
}

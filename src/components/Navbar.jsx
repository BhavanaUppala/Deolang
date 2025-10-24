export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white py-3">
      <ul className="flex justify-center space-x-6 text-lg font-medium">
        <li className="hover:text-gray-200 cursor-pointer">Home</li>
        <li className="hover:text-gray-200 cursor-pointer">Categories</li>
        <li className="hover:text-gray-200 cursor-pointer">Cart</li>
        <li className="hover:text-gray-200 cursor-pointer">Orders</li>
        <li className="hover:text-gray-200 cursor-pointer">Profile</li>
      </ul>
    </nav>
  );
}

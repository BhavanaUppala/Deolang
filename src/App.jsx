import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { products } from "./data/products";

function App() {
  return (
    <div>
      <Header />
      <Navbar />
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Popular Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {products.map((item) => (
            <div
              key={item.id}
              className="border p-4 rounded-lg shadow hover:shadow-md transition text-center"
            >
              <img
                src={item.img}
                alt={item.name}
                style={{
                  width: "200px",
                  height: "200px",
                  objectFit: "cover",
                  margin: "0 auto",
                  borderRadius: "8px",
                }}
              />

              <h3 className="text-lg font-semibold mt-3">{item.name}</h3>
              <p className="text-gray-600">₹{item.price}</p>

              <button
                className="mt-2 bg-blue-500 text-white px-4 py-1 rounded"
                style={{ cursor: "pointer" }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;

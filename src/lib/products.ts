import phone from "@/assets/product-phone.jpg";
import laptop from "@/assets/product-laptop.jpg";
import headphones from "@/assets/product-headphones.jpg";
import tv from "@/assets/product-tv.jpg";
import ac from "@/assets/product-ac.jpg";
import fridge from "@/assets/product-fridge.jpg";
import watch from "@/assets/product-watch.jpg";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  image: string;
  hoverImage: string;
  badge?: "Hot" | "New" | "Sale" | "Bestseller";
  stock: number;
  description: string;
};

export const products: Product[] = [
  { id: "p1", name: "Galaxy Pro X 5G Smartphone", brand: "Samsung", category: "Mobiles", price: 64999, mrp: 79999, rating: 4.6, reviews: 1284, image: phone, hoverImage: watch, badge: "Hot", stock: 4, description: "Flagship 6.7-inch AMOLED, 200MP camera, AI-powered." },
  { id: "p2", name: "UltraBook 14 M-series Laptop", brand: "Apple", category: "Laptops", price: 124900, mrp: 139900, rating: 4.8, reviews: 532, image: laptop, hoverImage: phone, badge: "Bestseller", stock: 12, description: "M-series chip, all-day battery, Liquid Retina display." },
  { id: "p3", name: "Studio Wireless Headphones", brand: "Sony", category: "Accessories", price: 24990, mrp: 34990, rating: 4.7, reviews: 2104, image: headphones, hoverImage: watch, badge: "Sale", stock: 18, description: "Industry-leading noise cancellation, 30hr battery." },
  { id: "p4", name: "QLED 55\" 4K Smart TV", brand: "LG", category: "TVs", price: 58999, mrp: 89999, rating: 4.5, reviews: 876, image: tv, hoverImage: laptop, badge: "Sale", stock: 7, description: "Quantum dot, Dolby Vision IQ, webOS smart." },
  { id: "p5", name: "1.5T Inverter Split AC", brand: "Daikin", category: "ACs", price: 38990, mrp: 52000, rating: 4.6, reviews: 654, image: ac, hoverImage: fridge, badge: "Hot", stock: 3, description: "5-star, copper coil, PM 2.5 filter." },
  { id: "p6", name: "Side-by-Side Refrigerator", brand: "Whirlpool", category: "Appliances", price: 76990, mrp: 99000, rating: 4.4, reviews: 412, image: fridge, hoverImage: ac, badge: "New", stock: 9, description: "584L frost-free, inverter compressor, 10yr warranty." },
  { id: "p7", name: "Sport Smartwatch Pro", brand: "Apple", category: "Accessories", price: 41900, mrp: 45900, rating: 4.7, reviews: 1820, image: watch, hoverImage: phone, badge: "New", stock: 22, description: "Always-on Retina, ECG, GPS, water resistant." },
  { id: "p8", name: "Pixel 9 Pro Smartphone", brand: "Google", category: "Mobiles", price: 84999, mrp: 109999, rating: 4.5, reviews: 612, image: phone, hoverImage: headphones, badge: "Hot", stock: 6, description: "Tensor G4, AI camera, 7yr updates." },
];

export const categories = [
  { name: "Mobiles", icon: "Smartphone" },
  { name: "Laptops", icon: "Laptop" },
  { name: "TVs", icon: "Tv" },
  { name: "ACs", icon: "Wind" },
  { name: "Refrigerators", icon: "Refrigerator" },
  { name: "Headphones", icon: "Headphones" },
  { name: "Smartwatches", icon: "Watch" },
  { name: "Cameras", icon: "Camera" },
  { name: "Gaming", icon: "Gamepad2" },
  { name: "Kitchen", icon: "ChefHat" },
];

export const brands = ["Samsung", "Apple", "Sony", "LG", "Daikin", "Whirlpool", "Google", "Bosch", "Dell", "HP", "OnePlus", "Boat"];

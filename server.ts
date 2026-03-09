import express from "express";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const PROPERTIES = [
  {
    id: "1",
    type: "shop",
    title: "Glass-Front Retail Hub",
    price: 18500,
    sqft: 1200,
    address: "Main Market, Naraingarh",
    lat: 30.4755,
    lng: 77.1285,
    owner: "Rajesh Kumar",
    contact: "+91 98765 43210",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    description: "A stunning modern retail space featuring floor-to-ceiling glass panels. Perfect for high-end boutiques or tech showrooms looking for maximum visibility in the city center."
  },
  {
    id: "2",
    type: "house",
    title: "Modern Suburban Villa",
    price: 32000,
    sqft: 2400,
    address: "Model Town, Naraingarh",
    lat: 30.4800,
    lng: 77.1320,
    owner: "Suman Devi",
    contact: "+91 87654 32109",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    description: "Elegant 3-bedroom villa with professional landscaping and warm evening lighting. Features an open-concept living area and a private backyard garden."
  },
  {
    id: "3",
    type: "shop",
    title: "Industrial Creative Studio",
    price: 12000,
    sqft: 850,
    address: "Old Bus Stand Road, Naraingarh",
    lat: 30.4720,
    lng: 77.1250,
    owner: "Amit Sharma",
    contact: "+91 76543 21098",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    description: "Sleek, minimalist commercial space with polished concrete floors and exposed ceilings. Ideal for design agencies or creative startups."
  },
  {
    id: "4",
    type: "house",
    title: "Contemporary Lakeside Manor",
    price: 45000,
    sqft: 3600,
    address: "Green Valley, Naraingarh",
    lat: 30.4850,
    lng: 77.1350,
    owner: "Vikram Singh",
    contact: "+91 65432 10987",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    description: "A architectural masterpiece featuring clean lines and expansive windows. This premium residence offers luxury living with state-of-the-art smart home integration."
  },
  {
    id: "5",
    type: "shop",
    title: "Corporate Corner Suite",
    price: 25000,
    sqft: 1800,
    address: "Ambala Road, Naraingarh",
    lat: 30.4780,
    lng: 77.1200,
    owner: "Deepak Gupta",
    contact: "+91 54321 09876",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    description: "Prime corner location in a modern glass-and-steel building. Offers exceptional brand exposure and a professional environment for corporate offices."
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/properties", (req, res) => {
    res.json(PROPERTIES);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

import { useEffect } from "react";
import { StoreLocation } from "@/components/StoreLocation";

export default function StorePage() {
  useEffect(() => { document.title = "Visit Our Store — Ashray Electronics, Nagpur"; }, []);
  return (
    <div className="px-6 lg:px-12 py-10">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="font-display font-bold text-4xl md:text-5xl">Our Flagship Store</h1>
        <p className="text-muted-foreground mt-3">Experience every product hands-on with expert guidance, installation & after-sales service.</p>
      </div>
      <StoreLocation />
    </div>
  );
}

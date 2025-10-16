import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fetchCategories, fetchProductsByCategory, Product } from "@/lib/supabase";
import { useNavigate } from "react-router-dom";

// Import category images
import medicrylAntibacterial from "@/assets/products/medicryl-antibacterial.jpg";
import timberMaster from "@/assets/products/timber-master.jpg";
import roofPaint from "@/assets/products/roof-paint.jpg";
import universalUndercoat from "@/assets/products/universal-undercoat.jpg";
import siliconeWaterRepellent from "@/assets/products/silicone-water-repellent.jpg";
import strongholdAdhesive from "@/assets/products/stronghold-adhesive.jpg";

const ProductCategories = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<string[]>([]);
  const [categoryProducts, setCategoryProducts] = useState<{ [key: string]: Product[] }>({});
  const [loading, setLoading] = useState(true);
  
  const categoryImages: { [key: string]: string } = {
    "Interior Paints": medicrylAntibacterial,
    "Exterior Paints": medicrylAntibacterial,
    "Wood Finishes": timberMaster,
    "Roof & Floor Paints": roofPaint,
    "Undercoats": universalUndercoat,
    "Specialized Coatings": siliconeWaterRepellent,
    "Stronghold Adhesives": strongholdAdhesive
  };

  useEffect(() => {
    const loadCategories = async () => {
      setLoading(true);
      const cats = await fetchCategories();
      setCategories(cats);
      
      // Load products for each category
      const productsMap: { [key: string]: Product[] } = {};
      for (const cat of cats) {
        const products = await fetchProductsByCategory(cat);
        productsMap[cat] = products;
      }
      setCategoryProducts(productsMap);
      setLoading(false);
    };
    loadCategories();
  }, []);

  return (
    <section id="categories" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 text-center animate-fade-in">
          <h2 className="mb-4 text-4xl font-bold text-foreground lg:text-5xl">
            Product Categories
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Explore our complete range of premium paint products and solutions
          </p>
        </div>

        {/* Categories Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
              <p className="text-muted-foreground">Loading categories...</p>
            </div>
          </div>
        ) : categories.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-lg text-muted-foreground">
              No categories available yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const productsInCategory = categoryProducts[category] || [];
              
              return (
                <Card
                  key={category}
                  className="group relative overflow-hidden shadow-sm transition-smooth hover:shadow-elegant animate-scale-in cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Category Image */}
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={categoryImages[category] || medicrylAntibacterial}
                      alt={category}
                      className="h-full w-full object-cover transition-smooth group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  </div>

                  {/* Category Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="mb-2 text-2xl font-bold">{category}</h3>
                    <p className="mb-4 text-sm text-white/80">
                      {productsInCategory.length} {productsInCategory.length === 1 ? 'product' : 'products'} available
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="group/btn"
                      onClick={() => {
                        const firstProduct = productsInCategory[0];
                        if (firstProduct) {
                          navigate(`/product/${firstProduct.id}`);
                        }
                      }}
                    >
                      Explore
                      <ArrowRight className="ml-2 h-4 w-4 transition-smooth group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductCategories;

import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { fetchFeaturedProducts, Product } from "@/lib/supabase";

const FeaturedProducts = () => {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      setLoading(true);
      const products = await fetchFeaturedProducts();
      setFeatured(products);
      setLoading(false);
    };
    loadFeaturedProducts();
  }, []);

  return (
    <section id="products" className="py-20 gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 text-center animate-fade-in">
          <h2 className="mb-4 text-4xl font-bold text-foreground lg:text-5xl">
            Featured Products
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Discover our most popular paint solutions trusted by professionals and homeowners alike
          </p>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
              <p className="text-muted-foreground">Loading products...</p>
            </div>
          </div>
        ) : featured.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-lg text-muted-foreground">
              No featured products available yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, index) => (
              <Card
                key={product.id}
                className="group overflow-hidden shadow-sm transition-smooth hover:shadow-elegant animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square overflow-hidden bg-secondary">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-full w-full object-cover transition-smooth group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                      No Image
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="mb-2 text-sm font-medium text-primary">
                    {product.category}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground line-clamp-3">
                    {product.description}
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Link to={`/product/${product.id}`} className="w-full">
                    <Button className="w-full group">
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4 transition-smooth group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {/* View All Products CTA */}
        <div className="mt-12 text-center animate-fade-in">
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}
          >
            View All Products
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

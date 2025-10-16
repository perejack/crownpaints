import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Check, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { fetchProductById, fetchProductsByCategory, Product } from "@/lib/supabase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;
      
      setLoading(true);
      const productData = await fetchProductById(id);
      setProduct(productData);
      
      if (productData) {
        const related = await fetchProductsByCategory(productData.category);
        setRelatedProducts(related.filter(p => p.id !== productData.id).slice(0, 3));
      }
      
      setLoading(false);
    };
    
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
            <p className="text-muted-foreground">Loading product...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold">Product Not Found</h1>
            <p className="mb-6 text-muted-foreground">
              Sorry, we couldn't find the product you're looking for.
            </p>
            <Link to="/">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleCallClick = () => {
    window.open(`tel:+254752539250`, "_self");
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Hello! I'd like to order: ${product.name}\n\nPlease provide pricing and availability information.`
    );
    window.open(`https://wa.me/254752539250?text=${message}`, "_blank");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Back Button */}
        <div className="border-b bg-secondary/30">
          <div className="container mx-auto px-4 py-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Products
              </Button>
            </Link>
          </div>
        </div>

        {/* Product Details */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Product Image */}
              <div className="animate-fade-in-left">
                <Card className="overflow-hidden shadow-elegant">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-square items-center justify-center bg-secondary text-muted-foreground">
                      No Image Available
                    </div>
                  )}
                </Card>
              </div>

              {/* Product Info */}
              <div className="flex flex-col animate-fade-in-right">
                <Badge className="mb-4 w-fit">{product.category}</Badge>
                
                <h1 className="mb-4 text-4xl font-bold text-foreground lg:text-5xl">
                  {product.name}
                </h1>
                
                <p className="mb-6 text-lg text-muted-foreground">
                  {product.description}
                </p>

                {/* Features */}
                {product.features && product.features.length > 0 && (
                  <div className="mb-8">
                    <h2 className="mb-4 text-2xl font-semibold text-foreground">
                      Key Features
                    </h2>
                    <ul className="space-y-3">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                            <Check className="h-3 w-3 text-primary" />
                          </div>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Available Sizes */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mb-8">
                    <h2 className="mb-4 text-2xl font-semibold text-foreground">
                      Available Sizes
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      {product.sizes.map((size, index) => (
                        <Badge key={index} variant="outline" className="px-4 py-2 text-base">
                          {size}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Order Buttons */}
                <div className="mt-auto">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                      size="lg"
                      className="flex-1 text-lg gradient-hero shadow-elegant hover:shadow-glow"
                      onClick={handleCallClick}
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      Call to Order
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="flex-1 text-lg border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700 dark:border-green-600 dark:text-green-400 dark:hover:bg-green-950"
                      onClick={handleWhatsAppClick}
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Order via WhatsApp
                    </Button>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Contact us at +254 752 539 250 for pricing and availability
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="border-t bg-secondary/30 py-16">
            <div className="container mx-auto px-4">
              <h2 className="mb-8 text-3xl font-bold text-foreground">
                Related Products
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {relatedProducts.map((relatedProduct) => (
                  <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`}>
                    <Card className="group overflow-hidden shadow-sm transition-smooth hover:shadow-elegant">
                      <div className="aspect-square overflow-hidden bg-secondary">
                        {relatedProduct.image_url ? (
                          <img
                            src={relatedProduct.image_url}
                            alt={relatedProduct.name}
                            className="h-full w-full object-cover transition-smooth group-hover:scale-110"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-muted-foreground">
                            No Image
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <h3 className="mb-2 text-lg font-semibold text-foreground line-clamp-2">
                          {relatedProduct.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {relatedProduct.description}
                        </p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ProductDetail;

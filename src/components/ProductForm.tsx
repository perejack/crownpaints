import { useState, useEffect } from "react";
import { ArrowLeft, Upload, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  Product,
  ProductInput,
  createProduct,
  updateProduct,
  uploadProductImage,
  deleteProductImage,
  fetchCategories,
} from "@/lib/supabase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface ProductFormProps {
  product?: Product | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const defaultCategories = [
  "Interior Paints",
  "Exterior Paints",
  "Wood Finishes",
  "Roof & Floor Paints",
  "Undercoats",
  "Specialized Coatings",
  "Stronghold Adhesives",
];

const ProductForm = ({ product, onSuccess, onCancel }: ProductFormProps) => {
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    product?.image_url || null
  );
  const [categories, setCategories] = useState<string[]>(defaultCategories);
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  const [formData, setFormData] = useState<ProductInput>({
    name: product?.name || "",
    category: product?.category || "",
    description: product?.description || "",
    features: product?.features || [],
    sizes: product?.sizes || [],
    is_featured: product?.is_featured || false,
    quantity_litres: product?.quantity_litres || 0,
    price: product?.price || null,
    image_url: product?.image_url || null,
  });

  const [featureInput, setFeatureInput] = useState("");
  const [sizeInput, setSizeInput] = useState("");

  const { toast } = useToast();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const dbCategories = await fetchCategories();
    if (dbCategories.length > 0) {
      // Merge default categories with database categories
      const allCategories = [
        ...new Set([...defaultCategories, ...dbCategories]),
      ];
      setCategories(allCategories);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type.toLowerCase())) {
        toast({
          title: "Invalid File Type",
          description: "Please upload only JPG, JPEG, or PNG images",
          variant: "destructive",
        });
        e.target.value = ''; // Reset input
        return;
      }

      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        toast({
          title: "File Too Large",
          description: "Image size must be less than 5MB",
          variant: "destructive",
        });
        e.target.value = ''; // Reset input
        return;
      }

      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setFormData({ ...formData, image_url: null });
  };

  const handleAddFeature = () => {
    if (featureInput.trim()) {
      setFormData({
        ...formData,
        features: [...(formData.features || []), featureInput.trim()],
      });
      setFeatureInput("");
    }
  };

  const handleRemoveFeature = (index: number) => {
    const newFeatures = [...(formData.features || [])];
    newFeatures.splice(index, 1);
    setFormData({ ...formData, features: newFeatures });
  };

  const handleAddSize = () => {
    if (sizeInput.trim()) {
      setFormData({
        ...formData,
        sizes: [...(formData.sizes || []), sizeInput.trim()],
      });
      setSizeInput("");
    }
  };

  const handleRemoveSize = (index: number) => {
    const newSizes = [...(formData.sizes || [])];
    newSizes.splice(index, 1);
    setFormData({ ...formData, sizes: newSizes });
  };

  const handleAddNewCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      const updatedCategories = [...categories, newCategory.trim()];
      setCategories(updatedCategories);
      setFormData({ ...formData, category: newCategory.trim() });
      setNewCategory("");
      setShowNewCategory(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      let imageUrl = formData.image_url;

      // Upload new image if selected
      if (imageFile) {
        // Delete old image if updating
        if (product?.image_url) {
          await deleteProductImage(product.image_url);
        }

        const uploadedUrl = await uploadProductImage(imageFile);
        if (uploadedUrl) {
          imageUrl = uploadedUrl;
        } else {
          toast({
            title: "Warning",
            description: "Failed to upload image, continuing without it",
          });
        }
      }

      const productData: ProductInput = {
        ...formData,
        image_url: imageUrl,
        price: formData.price ? Number(formData.price) : null,
        quantity_litres: Number(formData.quantity_litres) || 0,
      };

      let result;
      if (product) {
        // Update existing product
        result = await updateProduct(product.id, productData);
      } else {
        // Create new product
        result = await createProduct(productData);
      }

      if (result) {
        toast({
          title: "Success",
          description: `Product ${product ? "updated" : "created"} successfully`,
        });
        onSuccess();
      } else {
        toast({
          title: "Error",
          description: `Failed to ${product ? "update" : "create"} product`,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error saving product:", error);
      toast({
        title: "Error",
        description: "An error occurred while saving the product",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-secondary/30 py-4 sm:py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-4 sm:mb-6 flex items-center gap-2 sm:gap-4">
            <Button variant="ghost" size="sm" onClick={onCancel}>
              <ArrowLeft className="mr-1 sm:mr-2 h-4 w-4" />
              Back
            </Button>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
              {product ? "Edit Product" : "Add New Product"}
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
              {/* Left Column - Image Upload */}
              <Card className="p-4 sm:p-6 lg:col-span-1">
                <h2 className="mb-3 sm:mb-4 text-lg sm:text-xl font-semibold">Product Image</h2>
                <div className="space-y-4">
                  {imagePreview ? (
                    <div className="relative aspect-square overflow-hidden rounded-lg border">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute right-2 top-2"
                        onClick={handleRemoveImage}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed">
                      <div className="text-center">
                        <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                        <p className="mt-2 text-sm text-muted-foreground">
                          No image selected
                        </p>
                      </div>
                    </div>
                  )}

                  <div>
                    <Label htmlFor="image">Upload Image (JPG, JPEG, PNG only)</Label>
                    <Input
                      id="image"
                      type="file"
                      accept="image/jpeg,image/jpg,image/png"
                      onChange={handleImageChange}
                      className="mt-2"
                    />
                    <p className="mt-1 text-xs text-muted-foreground">
                      Maximum file size: 5MB
                    </p>
                  </div>
                </div>
              </Card>

              {/* Right Column - Product Details */}
              <Card className="p-4 sm:p-6 lg:col-span-2">
                <h2 className="mb-3 sm:mb-4 text-lg sm:text-xl font-semibold">Product Details</h2>
                <div className="space-y-4">
                  {/* Product Name */}
                  <div>
                    <Label htmlFor="name">
                      Product Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g., Economy Vesta Emulsion - Brilliant White"
                      required
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <Label htmlFor="category">
                      Category <span className="text-destructive">*</span>
                    </Label>
                    {showNewCategory ? (
                      <div className="mt-2 flex gap-2">
                        <Input
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                          placeholder="Enter new category"
                        />
                        <Button
                          type="button"
                          onClick={handleAddNewCategory}
                          size="sm"
                        >
                          Add
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setShowNewCategory(false)}
                          size="sm"
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <div className="mt-2 flex gap-2">
                        <Select
                          value={formData.category}
                          onValueChange={(value) =>
                            setFormData({ ...formData, category: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setShowNewCategory(true)}
                          size="sm"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      placeholder="Enter product description"
                      rows={4}
                    />
                  </div>

                  {/* Price and Quantity */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="price">Price (KSh)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={formData.price || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            price: e.target.value ? Number(e.target.value) : null,
                          })
                        }
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <Label htmlFor="quantity_litres">Quantity (Litres)</Label>
                      <Input
                        id="quantity_litres"
                        type="number"
                        step="0.01"
                        value={formData.quantity_litres}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            quantity_litres: Number(e.target.value) || 0,
                          })
                        }
                        placeholder="0.00"
                      />
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <Label>Features</Label>
                    <div className="mt-2 space-y-2">
                      {formData.features && formData.features.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {formData.features.map((feature, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-2 rounded-md bg-secondary px-3 py-1"
                            >
                              <span className="text-sm">{feature}</span>
                              <button
                                type="button"
                                onClick={() => handleRemoveFeature(index)}
                                className="text-muted-foreground hover:text-destructive"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Input
                          value={featureInput}
                          onChange={(e) => setFeatureInput(e.target.value)}
                          placeholder="Add a feature"
                          onKeyPress={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddFeature();
                            }
                          }}
                        />
                        <Button
                          type="button"
                          onClick={handleAddFeature}
                          size="sm"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Sizes */}
                  <div>
                    <Label>Available Sizes</Label>
                    <div className="mt-2 space-y-2">
                      {formData.sizes && formData.sizes.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {formData.sizes.map((size, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-2 rounded-md bg-secondary px-3 py-1"
                            >
                              <span className="text-sm">{size}</span>
                              <button
                                type="button"
                                onClick={() => handleRemoveSize(index)}
                                className="text-muted-foreground hover:text-destructive"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Input
                          value={sizeInput}
                          onChange={(e) => setSizeInput(e.target.value)}
                          placeholder="Add a size (e.g., 4L, 10L)"
                          onKeyPress={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddSize();
                            }
                          }}
                        />
                        <Button type="button" onClick={handleAddSize} size="sm">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Featured Toggle */}
                  <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                      <Label htmlFor="featured">Featured Product</Label>
                      <p className="text-sm text-muted-foreground">
                        Display this product on the homepage
                      </p>
                    </div>
                    <Switch
                      id="featured"
                      checked={formData.is_featured}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, is_featured: checked })
                      }
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="flex-1 gradient-hero shadow-elegant hover:shadow-glow order-2 sm:order-1"
                    >
                      {loading
                        ? "Saving..."
                        : product
                        ? "Update Product"
                        : "Create Product"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={onCancel}
                      disabled={loading}
                      className="order-1 sm:order-2"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductForm;

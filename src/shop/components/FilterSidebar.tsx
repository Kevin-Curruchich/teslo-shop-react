import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useSearchParams } from "react-router";
import { PRICE_RANGES } from "@/lib/utils";

export const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const sizes = [
    { id: "xs", label: "XS" },
    { id: "s", label: "S" },
    { id: "m", label: "M" },
    { id: "l", label: "L" },
    { id: "xl", label: "XL" },
    { id: "xxl", label: "XXL" },
  ];

  const currentSizes = searchParams.get("sizes")?.split(",") || [];
  const currentPrice = searchParams.get("price") || "any";

  const handleSizeChanged = (sizeId: string) => {
    const newSizes = currentSizes.includes(sizeId)
      ? currentSizes.filter((id: string) => id !== sizeId)
      : [...currentSizes, sizeId];

    searchParams.set("sizes", newSizes.join(","));
    searchParams.set("page", "1");
    setSearchParams(searchParams);
  };

  const handlePriceChange = (priceId: string) => {
    searchParams.set("price", priceId);
    searchParams.set("page", "1");
    setSearchParams(searchParams);
  };

  return (
    <div className="w-64 space-y-6">
      <div>
        <h3 className="font-semibold text-lg mb-4">Filtros</h3>
      </div>

      {/* Sizes */}
      <div className="space-y-4">
        <h4 className="font-medium">Tallas</h4>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <Button
              key={size.id}
              size="sm"
              className="h-8"
              variant={currentSizes.includes(size.id) ? "default" : "outline"}
              onClick={() => handleSizeChanged(size.id)}
            >
              {size.label}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-4">
        <h4 className="font-medium">Precio</h4>
        <RadioGroup defaultValue="" className="space-y-3">
          {PRICE_RANGES.map((range) => (
            <div key={range.id} className="flex items-center space-x-2">
              <RadioGroupItem
                value={range.id}
                id={`price-${range.id}`}
                checked={currentPrice === range.id}
                onClick={() => handlePriceChange(range.id)}
              />
              <Label
                htmlFor={`price-${range.id}`}
                className="text-sm cursor-pointer"
              >
                {range.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
};

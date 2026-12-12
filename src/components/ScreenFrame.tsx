import type { Product } from "@/lib/products";

// Real dashboard screenshot-a browser frame-kulla kaattum.
// variant="crop"  -> card / hero (2:1 crop, top-left)
// variant="full"  -> muzhu screenshot (See it in action section)
export default function ScreenFrame({
  product,
  variant = "crop",
  priority = false,
}: {
  product: Product;
  variant?: "crop" | "full";
  priority?: boolean;
}) {
  return (
    <div className={`pr-frame pr-frame-${variant}`}>
      <div className="pr-frame-bar">
        <i /><i /><i />
        <span>{product.name}</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.image}
        alt={`${product.name} dashboard`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}

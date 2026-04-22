import Image from "next/image";

type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
};

export function ProductCard({ product }: { product: Product }) {
    return (
        <div className="group rounded-xl border bg-card p-4 transition-all hover:shadow-lg hover:-translate-y-1">
            <div className="aspect-square overflow-hidden rounded-lg bg-gray-800">
                <Image
                    src={`/images/${product.image}`}
                    alt={product.name}
                    width={300}
                    height={300}
                    loading="eager"
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
            </div>
            <div className="mt-4">
                <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
                <p className="mt-1 text-xl font-bold text-primary">
                    {new Intl.NumberFormat("ru-RU", {
                        style: "currency",
                        currency: "RUB",
                        minimumFractionDigits: 0,
                    }).format(product.price)}
                </p>
            </div>
        </div>
    );
}
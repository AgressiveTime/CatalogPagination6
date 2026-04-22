import { db } from "@/db/db";
import { products } from "@/db/schema";
import { ProductCard } from "@/components/ProductCard";
import { Pagination } from "@/components/Pagination";
import { BackButton } from "@/components/HomeButton";
import { count, desc } from "drizzle-orm";

const ITEMS_PER_PAGE = 6;

interface SearchParams {
    page?: string;
}

export default async function CatalogPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const params = await searchParams;
    const rawPage = Number(params.page);
    const currentPage = isNaN(rawPage) || rawPage < 1 ? 1 : rawPage;
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;

    const productsList = await db
        .select()
        .from(products)
        .orderBy(desc(products.id))
        .limit(ITEMS_PER_PAGE)
        .offset(offset);

    const totalResult = await db.select({ count: count() }).from(products);
    const totalCount = totalResult[0]?.count ?? 0;
    const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Каталог товаров</h1>
                <BackButton />
            </div>

            {productsList.length === 0 ? (
                <p className="text-center text-muted-foreground">Товары не найдены</p>
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {productsList.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <div className="sticky bottom-0 bg-background/80 backdrop-blur-sm py-4">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            baseUrl="/catalog"
                        />
                    </div>
                </>
            )}
        </main>
    );
}
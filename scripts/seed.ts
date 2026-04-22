import { db } from "../db/db";
import { products } from "../db/schema";

const sampleProducts = [
    { name: "Кроссовки Air Flow", price: 4999, image: "1.jpg" },
    { name: "Спортивные штаны", price: 2499, image: "2.jpg" },
    { name: "Футболка хлопок", price: 1299, image: "3.jpg" },
    { name: "Рюкзак городской", price: 3999, image: "4.jpg" },
    { name: "Носки 5 пар", price: 599, image: "5.jpg" },
    { name: "Кепка унисекс", price: 899, image: "6.jpg" },
];

async function seed() {
    await db.delete(products);
    for (let i = 0; i < 30; i++) {
        const base = sampleProducts[i % sampleProducts.length];
        await db.insert(products).values({
            name: `${base.name} ${Math.floor(i / 6) + 1}`,
            price: base.price + (i % 3) * 100,
            image: base.image,
        });
    }
    console.log("✅ Добавлено 30 товаров");
}

seed().catch(console.error);
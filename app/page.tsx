import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">Добро пожаловать</h1>
      <Link href="/catalog" className="text-primary underline text-xl">
        Перейти в каталог →
      </Link>
    </main>
  );
}
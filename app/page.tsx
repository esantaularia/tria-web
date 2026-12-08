import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7E3E1] text-[#B23A48] flex flex-col items-center justify-center gap-6 p-8 text-center">
      <Image src="/tria-icon.png" alt="Tria" width={120} height={120} className="rounded-3xl" />
      <h1 className="text-5xl font-bold">Tria</h1>
      <p className="max-w-md text-lg">
        Tria helps you get more out of your wardrobe: it suggests outfits using the clothes you
        already own, inspired by your Pinterest boards.
      </p>
      <a href="/privacy" className="underline">Privacy policy</a>
      <p className="text-sm opacity-70">Contact: esantaularia23+tria@gmail.com</p>
    </main>
  );
}
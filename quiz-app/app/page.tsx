import Quiz from "@/components/Quiz";

export default function Home() {
  return (
    <main className="min-h-screen bg-pink-100 flex items-center justify-center py-10">
      <div className="w-full max-w-2xl px-4 sm:px-6 lg:px-8">
        <Quiz />
      </div>
    </main>
  );
}

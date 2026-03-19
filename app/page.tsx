import Image from "next/image";

import Link from "next/link";



export default function Home() {
  return (
    
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="p-8">
        <h1 className="text-3xl font-bold">Mini GrowthBook</h1>
        <p className="mt-2 text-gray-600">A tiny feature flag platform.</p>

        <div className="mt-6">
          <Link
            href="/FeatureFlag"
            className="inline-block rounded bg-black px-4 py-2 text-white"
          >
            Go to Flags
          </Link>
        </div>
      </main>
    </div>
  );
}

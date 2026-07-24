import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <main className="flex-1 bg-white px-6 py-16 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
          Why This Demo Exists
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
          This page demonstrates an optimized hero section with immediate LCP
          image discovery. The image uses Next.js&nbsp;
          <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm font-mono">
            priority
          </code>{" "}
          and{" "}
          <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm font-mono">
            fetchPriority=&quot;high&quot;
          </code>{" "}
          to ensure the browser loads it first, eliminating the LCP delay found
          in the original audit.
        </p>
      </main>
      <Footer />
    </>
  );
}

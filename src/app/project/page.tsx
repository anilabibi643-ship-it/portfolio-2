import Image from "next/image";

export default function ProjectsPage() {
  return (
    <section className="mt-10 space-y-6">
      <h1 className="text-3xl font-bold">My Projects</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Project Card 1 */}
        <div className="p-4 border rounded-lg shadow hover:shadow-lg transition">
          <Image
            src="/image.png"
            alt="Portfolio Website"
            width={400}
            height={250}
            className="rounded-md mb-3"
          />

          <h2 className="text-xl font-semibold">Portfolio Website</h2>
          <p className="text-gray-600">
            A personal portfolio website built with Next.js and Tailwind CSS.
          </p>
        </div>

        {/* Project Card 2 */}
        <div className="p-4 border rounded-lg shadow hover:shadow-lg transition">
          <Image
            src="/imj2.jpg"
            alt="E-commerce Store"
            width={400}
            height={250}
            className="rounded-md mb-3"
          />

          <h2 className="text-xl font-semibold">E-commerce Store</h2>
          <p className="text-gray-600">
            A modern online store with product listings and shopping cart.
          </p>
        </div>

        {/* Project Card 3 */}
        <div className="p-4 border rounded-lg shadow hover:shadow-lg transition">
          <Image
            src="/imj3.jpg"
            alt="Blog Platform"
            width={400}
            height={250}
            className="rounded-md mb-3"
          />

          <h2 className="text-xl font-semibold">Blog Platform</h2>
          <p className="text-gray-600">
            A simple blog platform with dynamic posts and comments.
          </p>
        </div>
      </div>
    </section>
  );
}

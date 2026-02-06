import Image from "next/image";

export default function HomePage() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between mt-10">
      {/* Left Side Image */}
      <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
        <Image
          src="/profile.jpg"   // public folder wali image ka path
          alt="Profile Picture"
          className="rounded-full shadow-lg"
          width={200}
          height={200}
        />
      </div>

      {/* Right Side Text */}
      <div className="md:w-1/2 space-y-6 md:pl-10">
        <h1 className="text-4xl font-bold">Hi, I'm Anila 👋</h1>
        <h2 className="text-2xl text-gray-600">Frontend Developer</h2>
        <p className="text-gray-700">
          I build modern and responsive websites using Next.js and Tailwind CSS.
        </p>
        <a
          href="/projects"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}

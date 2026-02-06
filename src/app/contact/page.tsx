export default function ContactPage() {
  return (
    <section className="mt-10 space-y-6">
      <h1 className="text-3xl font-bold">Contact Me</h1>
      <p className="text-gray-700">
        Feel free to reach out via the form below:
      </p>
      <form className="space-y-4 max-w-md">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg"
          rows={5}
        ></textarea>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

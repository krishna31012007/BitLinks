 /* Code From AI */

import Link from "next/link";

export default function Contact() {
  return (
    <main className="min-h-screen bg-green-50 flex items-center justify-center px-6">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-xl">
        <h1 className="text-4xl font-bold text-green-700 text-center mb-2">
          Contact Me
        </h1>

        <p className="text-gray-600 text-center mb-8">
          Feel free to reach out through any of the platforms below.
        </p>

        <div className="space-y-4">
          <Link
            href={"mailto:chouhankrishna@2007@email.com"}
            className="flex items-center justify-between p-4 rounded-lg border hover:bg-green-50 transition"
          >
            <span>📧 Email</span>
            <span className="text-green-700">chouhankrishna2007@gmail.com</span>
          </Link>

          <Link
            href={"https://github.com/krishna31012007"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-lg border hover:bg-green-50 transition"
          >
            <span>💻 GitHub</span>
            <span className="text-green-700">@krishna31012007</span>
          </Link>

          <Link
            href={"https://www.linkedin.com/in/krishna-chouhan-7006a3333/"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-lg border hover:bg-green-50 transition"
          >
            <span>💼 LinkedIn</span>
            <span className="text-green-700">View Profile</span>
          </Link>

          <Link
            href={"https://x.com/home?lang=en-in"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-lg border hover:bg-green-50 transition"
          >
            <span>🐦 Twitter / X</span>
            <span className="text-green-700">@KrIsHnAXHn</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
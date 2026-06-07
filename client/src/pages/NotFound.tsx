import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";

const NotFound = () => (
  <main className="min-h-screen flex flex-col items-center justify-center bg-[#F5F7FA] px-6">
    <div className="text-center max-w-md">
      <FileQuestion
        className="w-16 h-16 mx-auto text-gray-300 mb-6"
        aria-hidden="true"
      />
      <h1 className="font-serif text-4xl font-bold text-[#1a1a18] mb-2">404</h1>
      <p className="text-lg text-gray-600 mb-1">Page not found</p>
      <p className="text-sm text-gray-400 mb-8">
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="inline-flex px-6 py-2.5 rounded-lg bg-[#1a1a18] text-white text-sm font-medium hover:bg-[#2d2d2b]"
      >
        Back Home
      </Link>
    </div>
  </main>
);

export default NotFound;

import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fefefe] text-center px-4">
      <h1 className="text-5xl font-bold text-[#2b3c36] mb-4">404</h1>
      <p className="text-xl text-[#688277] mb-6">Page Not Found</p>
      <Link
        to="/user"
        className="px-6 py-3 bg-[#afe8cf] text-[#121715] font-semibold rounded-full shadow hover:bg-[#91d6b6] transition"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound;

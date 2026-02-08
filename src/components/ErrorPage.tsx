import { useNavigate } from 'react-router';

const ErrorPage = ({ message = "Something went wrong.", status = 500 }) => {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-center h-full bg-red-50 px-4">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-bold text-red-600 mb-4">{status}</h1>
        <p className="text-2xl font-semibold text-gray-800 mb-2">Oops!</p>
        <p className="text-gray-600 mb-6">{message}</p>
        <button
          onClick={() => navigate("/")}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;

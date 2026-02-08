import { Outlet } from "react-router-dom";

export default function App() {
  return (
   
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-3xl font-bold mb-6">B2C.Client</h1>

      <Outlet/>
    </div>
  );
}

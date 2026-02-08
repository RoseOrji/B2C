import { createBrowserRouter } from 'react-router-dom';
import App from '@/App';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';
import ErrorPage from '@/components/ErrorPage';

 const router = createBrowserRouter([
     {
    path: "/",
    Component: App,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <div>Home</div>,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "signup",
        Component: Signup,
      },
    ],
  },
])


export default router;
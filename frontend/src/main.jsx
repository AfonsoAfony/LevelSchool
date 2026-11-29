
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {createBrowserRouter, RouterProvider} from "react-router-dom"; 
import Login from './components/Login.jsx';

import Verifier from './Verifier.jsx';

import { GoogleOAuthProvider } from '@react-oauth/google';
import LoginGoogle from './LoginGoogle.jsx';

import AreaOperadores from './components/AreaOperadores.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Verifier/>,
  },
  {
    path: "/alunos",
    element: <App/>,
  },
  {
    path: "/login",
    element: <Login/>
  },
  {
    path: "/operadores",
    element: <AreaOperadores/>
  }

]);

createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId="410368789410-eu7c0s80f765uep3dm6bjtbvtngcm0e5.apps.googleusercontent.com">
    <RouterProvider router={router} />
 </GoogleOAuthProvider>
   
)

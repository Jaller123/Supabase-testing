import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import './index.css'
import SignInPage from './pages/SignInPage'
import HomePage from './pages/HomePage'
import PostsPage from './pages/PostPage'
import ProtectedRoute from './routes/ProtectedRoute'

const router = createBrowserRouter([
  { path: '/', element: <App />, children: [
    { index: true, element: <HomePage /> },
    { path: 'signin', element: <SignInPage /> },
    { path: 'posts', element: <ProtectedRoute><PostsPage /></ProtectedRoute> },
  ] }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)

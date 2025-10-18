import React from 'react';
import Navbar from './components/Navbar';
import AlbumsList from './components/AlbumsList';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main className="container">
        <AlbumsList />
      </main>
      <ToastContainer position="top-right" autoClose={2500} />
    </div>
  );
}
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { db } from '../firebase';
import AlbumForm from './AlbumForm';
import ImagesList from './ImagesList';

export default function AlbumsList() {
  const [albums, setAlbums] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'albums'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, snap => {
      setAlbums(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (selected) {
    return <ImagesList album={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div>
      <AlbumForm onAdded={() => {}} />
      
      <div className="card">
        <div className="section-header">
          <h2 className="section-title">
            <span>🎨</span>
            Your Albums
          </h2>
          <span className="albums-count">
            {albums.length} {albums.length === 1 ? 'album' : 'albums'}
          </span>
        </div>

        {loading ? (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading your albums...</p>
          </div>
        ) : albums.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📁</div>
            <h3>No albums yet</h3>
            <p>Create your first album to get started!</p>
          </div>
        ) : (
          <div className="albums-grid">
            {albums.map(album => (
              <div 
                key={album.id} 
                className="album-item" 
                onClick={() => setSelected(album)}
              >
                <div className="album-content">
                  <h3 className="album-title">{album.name}</h3>
                  {album.description && (
                    <p className="album-description">{album.description}</p>
                  )}
                  <div className="album-meta">
                    <span className="album-date">
                      {album.createdAt?.toDate().toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
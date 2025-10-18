import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { db } from '../firebase';
import CarouselModal from './CarouselModal';
import ImageForm from './ImageForm';

export default function ImagesList({ album, onBack }) {
  const [images, setImages] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(-1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'images'), where('albumId', '==', album.id));
    const unsub = onSnapshot(q, snap => {
      setImages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, [album.id]);

  return (
    <div>
      <button className="back-button" onClick={onBack}>
        <span>←</span>
        Back to Albums
      </button>

      <div className="card">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              <span>🖼️</span>
              {album.name}
            </h2>
            {album.description && (
              <p className="album-description-detail">{album.description}</p>
            )}
          </div>
          <div className="header-actions">
            <span className="images-count">
              {images.length} {images.length === 1 ? 'image' : 'images'}
            </span>
            <button 
              className={`btn ${showForm ? 'btn-secondary' : ''}`}
              onClick={() => setShowForm(s => !s)}
            >
              {showForm ? (
                <>
                  <span>✕</span>
                  Cancel
                </>
              ) : (
                <>
                  <span>📷</span>
                  Add Image
                </>
              )}
            </button>
          </div>
        </div>

        {showForm && (
          <ImageForm 
            albumId={album.id} 
            onSaved={() => setShowForm(false)} 
          />
        )}

        {loading ? (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading images...</p>
          </div>
        ) : images.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📷</div>
            <h3>No images yet</h3>
            <p>Add your first image to this album!</p>
            {!showForm && (
              <button 
                className="btn" 
                onClick={() => setShowForm(true)}
                style={{ marginTop: '1rem' }}
              >
                <span>📷</span>
                Add First Image
              </button>
            )}
          </div>
        ) : (
          <div className="images-grid">
            {images.map((img, idx) => (
              <div 
                key={img.id} 
                className="image-card" 
                onClick={() => setCarouselIndex(idx)}
              >
                <img src={img.url} alt={img.title || 'Image'} />
                <div className="image-overlay">
                  <h4 className="image-title">{img.title || 'Untitled'}</h4>
                  <p className="image-index">Image {idx + 1} of {images.length}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {carouselIndex >= 0 && (
        <CarouselModal 
          images={images} 
          startIndex={carouselIndex} 
          onClose={() => setCarouselIndex(-1)} 
        />
      )}
    </div>
  );
}
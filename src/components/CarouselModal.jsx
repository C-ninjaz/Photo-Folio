import { useEffect, useState } from 'react';

export default function CarouselModal({ images, startIndex = 0, onClose }) {
  const [index, setIndex] = useState(startIndex);
  const img = images[index];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setIndex(i => (i - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') setIndex(i => (i + 1) % images.length);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [images.length, onClose]);

  const goToPrev = () => setIndex(i => (i - 1 + images.length) % images.length);
  const goToNext = () => setIndex(i => (i + 1) % images.length);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="carousel-modal" onClick={e => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close" onClick={onClose} title="Close (Esc)">
          ✕
        </button>

        {/* Navigation Buttons */}
        {images.length > 1 && (
          <>
            <button 
              className="carousel-nav carousel-prev" 
              onClick={goToPrev}
              title="Previous (←)"
            >
              ←
            </button>
            <button 
              className="carousel-nav carousel-next" 
              onClick={goToNext}
              title="Next (→)"
            >
              →
            </button>
          </>
        )}

        {/* Image Container */}
        <div className="carousel-content">
          <div className="carousel-image-container">
            <img 
              src={img.url} 
              alt={img.title || 'Image'} 
              className="carousel-image"
            />
          </div>
          
          {/* Image Info */}
          <div className="carousel-info">
            <h3 className="carousel-title">{img.title || 'Untitled'}</h3>
            <div className="carousel-meta">
              <span className="carousel-counter">
                {index + 1} of {images.length}
              </span>
              {img.createdAt && (
                <span className="carousel-date">
                  {img.createdAt.toDate().toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Thumbnail Strip */}
        {images.length > 1 && (
          <div className="carousel-thumbnails">
            {images.map((image, idx) => (
              <button
                key={image.id}
                className={`thumbnail ${idx === index ? 'active' : ''}`}
                onClick={() => setIndex(idx)}
              >
                <img src={image.url} alt={image.title || 'Thumbnail'} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
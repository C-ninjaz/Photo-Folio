import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { db } from '../firebase';

export default function ImageForm({ albumId, onSaved }) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!url.trim()) return toast.warn('Please enter an image URL');
    
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'images'), { 
        albumId, 
        title: title.trim() || 'Untitled', 
        url: url.trim(), 
        createdAt: serverTimestamp() 
      });
      toast.success('🖼️ Image added successfully!');
      setTitle(''); 
      setUrl(''); 
      onSaved && onSaved();
    } catch (error) {
      toast.error('Failed to add image. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="image-form-container">
      <div className="form-header">
        <h3>Add New Image</h3>
        <p>Add a beautiful image to your album</p>
      </div>
      
      <form onSubmit={handleSubmit} className="image-form">
        <div className="form-group">
          <label htmlFor="imageTitle" className="form-label">
            Image Title
          </label>
          <input
            id="imageTitle"
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Give your image a descriptive title"
            className="form-input"
            disabled={isSubmitting}
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl" className="form-label">
            Image URL *
          </label>
          <input
            id="imageUrl"
            type="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="form-input"
            disabled={isSubmitting}
            required
          />
          <small className="form-help">
            Paste a direct link to your image (JPG, PNG, GIF, WebP)
          </small>
        </div>

        {url && (
          <div className="image-preview">
            <label className="form-label">Preview</label>
            <div className="preview-container">
              <img 
                src={url} 
                alt="Preview" 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
                onLoad={(e) => {
                  e.target.style.display = 'block';
                  e.target.nextSibling.style.display = 'none';
                }}
              />
              <div className="preview-error" style={{display: 'none'}}>
                ⚠️ Unable to load image preview
              </div>
            </div>
          </div>
        )}

        <div className="form-actions">
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={onSaved}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button 
            className="btn" 
            type="submit" 
            disabled={isSubmitting || !url.trim()}
          >
            {isSubmitting ? (
              <>
                <span className="btn-spinner"></span>
                Adding...
              </>
            ) : (
              <>
                <span>📷</span>
                Add Image
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
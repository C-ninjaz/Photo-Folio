import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { db } from '../firebase';

export default function AlbumForm({ onAdded }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return toast.warn('Please enter an album name');
    
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'albums'), { 
        name: name.trim(), 
        description: description.trim(),
        createdAt: serverTimestamp() 
      });
      toast.success('✨ Album created successfully!');
      setName('');
      setDescription('');
      onAdded && onAdded();
    } catch (error) {
      toast.error('Failed to create album. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="card">
      <div className="section-header">
        <h2 className="section-title">
          <span>➕</span>
          Create New Album
        </h2>
      </div>
      
      <form onSubmit={handleSubmit} className="album-form">
        <div className="form-group">
          <label htmlFor="albumName" className="form-label">
            Album Name *
          </label>
          <input
            id="albumName"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter a memorable name for your album"
            className="form-input"
            disabled={isSubmitting}
            maxLength={50}
          />
        </div>

        <div className="form-group">
          <label htmlFor="albumDescription" className="form-label">
            Description (optional)
          </label>
          <input
            id="albumDescription"
            type="text"
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Add a brief description of this album"
            className="form-input"
            disabled={isSubmitting}
            maxLength={200}
          />
        </div>

        <div className="form-actions">
          <button 
            className="btn" 
            type="submit" 
            disabled={isSubmitting || !name.trim()}
          >
            {isSubmitting ? (
              <>
                <span className="btn-spinner"></span>
                Creating...
              </>
            ) : (
              <>
                <span>🎨</span>
                Create Album
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
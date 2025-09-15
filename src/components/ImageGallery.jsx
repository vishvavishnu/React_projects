import { useState, useEffect } from 'react';

export const ImageGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Example image data with stable URLs from picsum.photos
  const images = [
    {
      id: 1,
      url: 'https://picsum.photos/id/10/400/300',
      title: 'Nature Landscape'
    },
    {
      id: 2,
      url: 'https://picsum.photos/id/20/400/300',
      title: 'City View'
    },
    {
      id: 3,
      url: 'https://picsum.photos/id/30/400/300',
      title: 'Technology'
    },
    {
      id: 4,
      url: 'https://picsum.photos/id/40/400/300',
      title: 'Architecture'
    },
    {
      id: 5,
      url: 'https://picsum.photos/id/50/400/300',
      title: 'Abstract'
    },
    {
      id: 6,
      url: 'https://picsum.photos/id/60/400/300',
      title: 'Nature'
    }
  ];

  useEffect(() => {
    // Preload images
    const imagePromises = images.map(image => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = image.url;
        img.onload = resolve;
        img.onerror = reject;
      });
    });

    Promise.all(imagePromises)
      .then(() => {
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load some images');
        setLoading(false);
      });
  }, []);

  const Modal = ({ image, onClose }) => (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <img src={image.url} alt={image.title} />
        <h3>{image.title}</h3>
      </div>
    </div>
  );

  return (
    <div className="example-card">
      <h3>Image Gallery</h3>
      
      {loading ? (
        <div className="gallery-loading">
          <div className="loading-spinner"></div>
          <p>Loading images...</p>
        </div>
      ) : error ? (
        <div className="gallery-error">
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      ) : (
        <div className="gallery-grid">
          {images.map(image => (
            <div 
              key={image.id} 
              className="gallery-item"
              onClick={() => setSelectedImage(image)}
            >
              <img 
                src={image.url} 
                alt={image.title}
                loading="lazy"
              />
              <div className="gallery-item-overlay">
                <span>{image.title}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedImage && (
        <Modal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
};
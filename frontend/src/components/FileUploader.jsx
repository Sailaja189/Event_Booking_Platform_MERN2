import { useState } from 'react';

export default function FileUploader({ onFileSelect, currentImage }) {
  const [preview, setPreview] = useState(currentImage || null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onFileSelect(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="form-group">
      <label>Event Image</label>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />
      {preview && (
        <img 
          src={preview} 
          alt="Preview" 
          style={{ 
            width: '100%', 
            maxHeight: '200px', 
            objectFit: 'cover', 
            borderRadius: '8px', 
            marginTop: '1rem' 
          }} 
        />
      )}
    </div>
  );
}

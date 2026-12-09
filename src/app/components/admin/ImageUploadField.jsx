'use client';

import { useEffect, useRef, useState } from 'react';
import { ImagePlus } from 'lucide-react';
import styles from './ImageUploadField.module.css';

export default function ImageUploadField({
  id,
  label,
  hint,
  initialUrl = null,
  alt,
  shape = 'cover',
  onImageChange,
}) {
  const [previewUrl, setPreviewUrl] = useState(initialUrl);
  const objectUrlRef = useRef(null);
  const hintId = `${id}-hint`;

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    objectUrlRef.current = URL.createObjectURL(file);
    setPreviewUrl(objectUrlRef.current);
    onImageChange?.({ url: objectUrlRef.current, file });
  };

  const previewClass = shape === 'portrait' ? styles.portrait : styles.cover;

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.preview} ${previewClass}`}>
        {previewUrl ? (
          <img src={previewUrl} alt={alt} className={styles.image} />
        ) : (
          <div className={styles.empty}>
            <ImagePlus size={28} strokeWidth={1.5} aria-hidden="true" />
            <span>No image yet</span>
          </div>
        )}
      </div>

      <div className={styles.controls}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        <input
          id={id}
          type="file"
          accept="image/*"
          className={styles.fileInput}
          onChange={handleFileChange}
          aria-describedby={hintId}
        />
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      </div>
    </div>
  );
}

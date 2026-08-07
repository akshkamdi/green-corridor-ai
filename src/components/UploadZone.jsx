import { useRef } from 'react';

const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];

export default function UploadZone({ onFile, error, onError }) {
  const inputRef = useRef(null);

  function validate(file) {
    if (!file) return;
    const typeOk =
      ACCEPTED.includes(file.type) ||
      /\.(jpe?g|png|webp)$/i.test(file.name);

    if (!typeOk) {
      onError('Please upload a JPG, PNG or WEBP image.');
      return;
    }
    onError('');
    onFile(file);
  }

  function onDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const file = e.dataTransfer.files?.[0];
    validate(file);
  }

  return (
    <div
      className={`upload-zone${error ? ' has-error' : ''}`}
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.currentTarget.classList.add('dragover');
      }}
      onDragLeave={(e) => e.currentTarget.classList.remove('dragover')}
      onDrop={onDrop}
    >
      <svg className="upload-icon" viewBox="0 0 48 48" fill="none" aria-hidden>
        <rect x="6" y="10" width="36" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 28l6-6 4 4 6-8 6 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="18" r="2.5" fill="currentColor" opacity="0.6" />
        <path d="M24 4v8M20 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <div className="upload-title">Drop an image here</div>
      <div className="upload-hint">or browse from your device</div>
      <div className="upload-formats">JPG / PNG / WEBP</div>
      {error ? <div className="error-msg">{error}</div> : null}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        hidden
        onChange={(e) => validate(e.target.files?.[0])}
      />
    </div>
  );
}

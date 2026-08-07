export default function ImagePreview({ previewUrl, meta, onRemove, onChange }) {
  return (
    <div className="image-preview">
      <div className="preview-frame">
        <img src={previewUrl} alt="Uploaded location preview" />
      </div>
      <div className="preview-meta panel" style={{ padding: '1.25rem' }}>
        <div className="meta-row">
          <span>Filename</span>
          <span>{meta.name}</span>
        </div>
        <div className="meta-row">
          <span>Dimensions</span>
          <span>
            {meta.width && meta.height ? `${meta.width} × ${meta.height} px` : 'Reading…'}
          </span>
        </div>
        <div className="meta-row">
          <span>File size</span>
          <span>{meta.sizeLabel || '—'}</span>
        </div>
        <div className="meta-row">
          <span>Format</span>
          <span>{meta.type?.replace('image/', '').toUpperCase() || '—'}</span>
        </div>
        <div className="btn-row" style={{ marginTop: '0.5rem' }}>
          <button type="button" className="btn btn-secondary" onClick={onChange}>
            Change image
          </button>
          <button type="button" className="btn btn-ghost" onClick={onRemove}>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

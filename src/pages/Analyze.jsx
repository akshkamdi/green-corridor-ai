import { useEffect, useState, useCallback } from 'react';
import UploadZone from '../components/UploadZone';
import ImagePreview from '../components/ImagePreview';
import AnalysisLoader from '../components/AnalysisLoader';
import AnalysisResult from '../components/AnalysisResult';
import { analyzeLocation } from '../services/analyzeLocation';

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function Analyze() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [step, setStep] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const clearImage = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setMeta(null);
    setResult(null);
    setError('');
    setAnalyzing(false);
    setStep('');
  }, [previewUrl]);

  function handleFile(f) {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const url = URL.createObjectURL(f);
    setFile(f);
    setPreviewUrl(url);
    setResult(null);
    setError('');

    const baseMeta = {
      name: f.name,
      size: f.size,
      sizeLabel: formatBytes(f.size),
      type: f.type,
      width: null,
      height: null,
    };
    setMeta(baseMeta);

    const img = new Image();
    img.onload = () => {
      setMeta((m) => ({
        ...m,
        width: img.naturalWidth,
        height: img.naturalHeight,
      }));
    };
    img.src = url;
  }

  function handleChange() {
    clearImage();
  }

  async function handleAnalyze() {
    if (!file || !meta) {
      setError('Please upload a location image first.');
      return;
    }

    setError('');
    setAnalyzing(true);
    setResult(null);

    try {
      const analysis = await analyzeLocation(
        {
          name: meta.name,
          width: meta.width,
          height: meta.height,
          size: meta.size,
          file,
        },
        {
          onStep: (s) => setStep(s),
          useMock: true,
        },
      );
      setResult(analysis);
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
      setStep('');
    }
  }

  return (
    <div className="page">
      <div className="container">
        <div className="eyebrow">
          Assessment workflow
          <span
            className="info-tip"
            data-tip="This interface demonstrates the proposed GreenCorridor workflow. Environmental predictions shown here are illustrative and will be replaced by field-validated models and datasets."
          >
            i
          </span>
        </div>
        <h1 className="section-title">Analyze a Location</h1>
        <p className="section-sub">
          Upload an image of a road, footpath, open space or urban area to explore the proposed
          GreenCorridor assessment workflow.
        </p>

        {!previewUrl && !analyzing && (
          <UploadZone onFile={handleFile} error={error} onError={setError} />
        )}

        {previewUrl && meta && !analyzing && !result && (
          <>
            <ImagePreview
              previewUrl={previewUrl}
              meta={meta}
              onRemove={clearImage}
              onChange={handleChange}
            />
            {error ? <div className="error-msg">{error}</div> : null}
            <div className="btn-row">
              <button type="button" className="btn btn-primary btn-lg" onClick={handleAnalyze}>
                Analyze Location
              </button>
            </div>
          </>
        )}

        {analyzing && <AnalysisLoader step={step} />}

        {result && !analyzing && (
          <div>
            {previewUrl && meta && (
              <div className="panel" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ width: 120, height: 80, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)', flexShrink: 0 }}>
                  <img src={previewUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{meta.name}</div>
                  <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginTop: 4 }}>
                    {meta.width && meta.height ? `${meta.width} × ${meta.height} px` : ''}
                    {meta.width ? ' · ' : ''}
                    Prototype analysis complete
                  </div>
                </div>
              </div>
            )}
            <AnalysisResult result={result} />
            <div className="btn-row" style={{ marginTop: '1.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={clearImage}>
                Analyze another location
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

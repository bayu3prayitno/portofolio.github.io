import React, { useEffect, useRef, useState } from 'react';

// pdfjs-dist is ~1MB (plus its worker) — only fetch it lazily, the first time
// a certificate thumbnail actually needs to render, instead of in the main bundle.
let pdfjsLibPromise = null;
const loadPdfJs = () => {
  if (!pdfjsLibPromise) {
    pdfjsLibPromise = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.js?url'),
    ]).then(([pdfjsLib, workerUrlModule]) => {
      pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrlModule.default;
      return pdfjsLib;
    });
  }
  return pdfjsLibPromise;
};

// The Laravel storage route doesn't send CORS headers, so a direct
// cross-origin fetch of the PDF is blocked by the browser. In dev, Vite
// proxies /storage same-origin (see vite.config.js) — route the request
// through that by stripping the API's own origin from the URL.
const toFetchableUrl = (url) => {
  if (!import.meta.env.DEV) return url;
  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}`;
  } catch {
    return url;
  }
};

// Renders the first page of a PDF certificate onto a canvas so it can be
// cropped/positioned exactly like a normal <img> (object-fit works on canvas).
const CertificateThumbnail = ({ src, alt, className, fallbackSrc }) => {
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);

    loadPdfJs()
      .then((pdfjsLib) => pdfjsLib.getDocument(toFetchableUrl(src)).promise)
      .then((pdf) => pdf.getPage(1))
      .then((page) => {
        if (cancelled || !canvasRef.current) return null;
        const viewport = page.getViewport({ scale: 2 });
        const canvas = canvasRef.current;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        return page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
      })
      .catch((err) => {
        console.error('Failed to render certificate thumbnail:', err);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [src]);

  if (failed) {
    return <img src={fallbackSrc} alt={alt} loading="lazy" className={className} />;
  }

  return <canvas ref={canvasRef} aria-label={alt} className={className} />;
};

export default CertificateThumbnail;

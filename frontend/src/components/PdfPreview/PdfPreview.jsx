import { useEffect, useRef, useState } from 'react';
import './PdfPreview.css';

let pdfjsPromise;

function loadPdfjs() {
  if (!pdfjsPromise) {
    pdfjsPromise = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
    ])
      .then(([pdfjs, worker]) => {
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
        return pdfjs;
      })
      .catch((error) => {
        pdfjsPromise = undefined;
        throw error;
      });
  }

  return pdfjsPromise;
}

export default function PdfPreview({ url, title }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !url) return;

    let cancelled = false;
    let loadingTask;
    let renderTask;

    setStatus('loading');

    async function renderPdf() {
      try {
        const pdfjs = await loadPdfjs();

        if (cancelled) return;

        loadingTask = pdfjs.getDocument(url);

        const pdf = await loadingTask.promise;

        if (cancelled) return;

        const page = await pdf.getPage(1);

        if (cancelled || !canvasRef.current) return;

        const canvas = canvasRef.current;

        const originalViewport = page.getViewport({
          scale: 1,
        });

        const viewport = page.getViewport({
          scale: 1000 / originalViewport.width,
        });

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        renderTask = page.render({
          canvas,
          canvasContext: canvas.getContext('2d'),
          viewport,
        });

        await renderTask.promise;

        if (!cancelled) {
          setStatus('ready');
        }
      } catch (error) {
        if (!cancelled) {
          console.error('Erreur de chargement du PDF :', error);
          setStatus('error');
        }
      }
    }

    renderPdf();

    return () => {
      cancelled = true;
      renderTask?.cancel();
      loadingTask?.destroy().catch(() => {});
    };
  }, [url, visible]);

  return (
    <div className="pdf-preview" ref={containerRef}>
      {status === 'loading' && (
        <span className="pdf-preview__message">
          Chargement du tract…
        </span>
      )}

      {status === 'error' && (
        <span className="pdf-preview__message">
          Aperçu indisponible
        </span>
      )}

      <canvas
        ref={canvasRef}
        hidden={status !== 'ready'}
        role="img"
        aria-label={`Première page : ${title}`}
      />
    </div>
  );
}

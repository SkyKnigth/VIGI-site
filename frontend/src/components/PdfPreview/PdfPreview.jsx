import { useEffect, useRef, useState } from 'react';
import * as pdfjs from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import './PdfPreview.css';

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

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
    let renderTask;

    setStatus('loading');

    const loadingTask = pdfjs.getDocument(url);

    async function renderPdf() {
      try {
        const pdf = await loadingTask.promise;
        const page = await pdf.getPage(1);

        if (cancelled || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const originalViewport = page.getViewport({ scale: 1 });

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
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    }

    renderPdf();

    return () => {
      cancelled = true;
      renderTask?.cancel();
      loadingTask.destroy().catch(() => {});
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
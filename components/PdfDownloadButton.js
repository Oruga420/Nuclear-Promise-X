'use client';

import { useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function PdfDownloadButton({ targetRef }) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!targetRef?.current || downloading) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(targetRef.current, {
        scale: 1.1,
        backgroundColor: '#f6f9ff',
        useCORS: true,
        logging: false,
        windowWidth: targetRef.current.scrollWidth,
      });
      const imgData = canvas.toDataURL('image/jpeg', 0.92);
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'pt',
        format: [canvas.width, canvas.height],
        compress: true,
      });
      pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height, undefined, 'MEDIUM');
      pdf.save('alejandro-de-la-mora-resume.pdf');
    } catch (error) {
      console.error('PDF download failed', error);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button
      type="button"
      className="download-btn"
      onClick={handleDownload}
      disabled={downloading}
      aria-label="Download resume as PDF"
      data-html2canvas-ignore="true"
    >
      {downloading ? 'Preparing PDF…' : 'Download PDF'}
    </button>
  );
}

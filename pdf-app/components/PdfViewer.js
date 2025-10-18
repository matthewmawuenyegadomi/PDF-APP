// components/PdfViewer.js
import { Document, Page, pdfjs } from 'react-pdf';
import { useState } from 'react';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function PdfViewer({ url }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  return (
    <>
      <Document file={url} onLoadSuccess={({ numPages }) => setNumPages(numPages)}>
        <Page pageNumber={pageNumber} />
      </Document>
      <div>
        <button onClick={() => setPageNumber((p) => Math.max(p - 1, 1))}>Prev</button>
        <span> {pageNumber} / {numPages} </span>
        <button onClick={() => setPageNumber((p) => Math.min(p + 1, numPages))}>Next</button>
      </div>
    </>
  );
}

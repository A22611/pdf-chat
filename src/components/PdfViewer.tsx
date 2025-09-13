import React, { useEffect, useState } from "react";

interface PdfViewerProps {
  file: File | null;
}

const PdfViewer: React.FC<PdfViewerProps> = ({ file }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) return;

    // preview
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    // file chnage
    return () => URL.revokeObjectURL(url);
  }, [file]);

  if (!file) {
    return <div style={{ color: "#888" }}>Upload a PDF to preview</div>;
  }

  return (
    <div className="pdf-viewer w-full h-full">
      {/* iframe for pdf img */}
      <iframe 
        src={previewUrl}
        title="PDF Preview"
        style={{ width: "100%", height: "100%", border: "none" }}
      />
    </div>
  );
};

export default PdfViewer;

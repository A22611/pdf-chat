import React, { useState } from "react";

interface PdfUploaderProps {
  onUploadComplete: (file: File) => void;
}

const PdfUploader: React.FC<PdfUploaderProps> = ({ onUploadComplete }) => {

  const [fileName, setFileName] = useState<string | null>(null);

  const [uploadProgress, setUploadProgress] = useState<number>(0);

  const [isUploading, setIsUploading] = useState(false);

  // when user choose file
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name); 
    setUploadProgress(0);
    setIsUploading(true);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setUploadProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);
        setIsUploading(false);
        onUploadComplete(file); 
      }
    }, 200);
  };

  return (
    <div className="flex flex-col items-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-5">

      {/* input for file (hide it) */}
      <input
        id="fileInput"
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* button to click upload */}
      <label
        htmlFor="fileInput"
        className="cursor-pointer bg-gradient-to-r from-blue-500 to-pink-500 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition"
      >
        {/* upload icon svg */}
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="17 8 12 3 7 8"></polyline>
          <line x1="12" y1="3" x2="12" y2="15"></line>
        </svg>
      </label>

      <h2 className="text-lg font-bold font-sans mt-3">Upload PDF to start chatting</h2>
      <p className="text-gray-600">Click or drag and drop your file here</p>

      {/* show file name */}
      {fileName && (
        <div className="text-gray-700 font-medium mt-2">
          📄 {fileName}
        </div>
      )}

      {/* show progress bar when uploading */}
      {isUploading && (
        <div className="w-full max-w-md mt-4">
          
          <div className="flex justify-between items-center mb-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <span>Uploading PDF...</span>
            </div>
            <span className="font-bold text-lg">{uploadProgress}%</span>
          </div>

          {/* progress line */}
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-pink-500 h-2 transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PdfUploader;

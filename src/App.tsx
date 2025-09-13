import { useState } from "react";
import PdfUploader from "./components/PdfUploader";
import PdfViewer from "./components/PdfViewer";
import ChatBox from "./components/ChatBox";
import "./App.css";

function App() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  return (
    <div className="app-container flex justify-center min-h-screen justify-items-center items-center bg-gray-100 flex-col">
      {!pdfFile ? (
        <div className="card border-2 border-dashed border-gray-500 bg-white p-4 rounded-lg md:w-md w-full overflow-hidden gap-4 transition-all min-h-[250px] text-center relative">
          <PdfUploader onUploadComplete={setPdfFile} />
        </div>
      ) : (
        <div className="card md:flex block flex-row md:w-[900px] w-full md:min-h-[500px] min-h-full gap-4 p-4 bg-white border-2 border-dashed border-gray-500 rounded-lg">
          {/* Left chat , input*/}
          <div className="md:flex-1 flex-0 relative">
            <ChatBox pdfFile={pdfFile} />
          </div>

          {/* right pdf */}
          <div className="md:flex-1 flex-0 p-2">
            <PdfViewer file={pdfFile} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

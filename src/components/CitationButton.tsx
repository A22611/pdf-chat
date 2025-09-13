import React from "react";

interface CitationButtonProps {
  page?: number; 
}

const CitationButton: React.FC<CitationButtonProps> = ({ page }) => {
  return (
    <button
      className="citation-button"
      onClick={() => {
        if (page !== undefined) {
          // scroll page
          console.log("Go to page:", page);
        }
      }}
    >
      {page !== undefined ? `Page ${page}` : ""} {/* show nothing if no page */}
    </button>
  );
};

export default CitationButton;

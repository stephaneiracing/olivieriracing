/**
 * ContentExporter.js
 * Component for exporting pilot content to JSON file
 * Generates download with timestamp
 */

import React, { useState } from 'react';

const ContentExporter = ({ pilotContent, disabled, buttonClass = 'btn btn-secondary' }) => {
  const [exporting, setExporting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  /**
   * Handle content export to JSON file
   */
  const handleExport = () => {
    if (!pilotContent) return;

    setExporting(true);

    try {
      // Update timestamp
      const exportData = {
        ...pilotContent,
        last_updated_at: new Date().toISOString(),
        exported_at: new Date().toISOString()
      };

      // Create JSON string with formatting
      const jsonString = JSON.stringify(exportData, null, 2);

      // Create Blob
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);

      // Generate filename
      const custId = pilotContent.pilot_info?.cust_id || 'unknown';
      const filename = `pilot_${custId}_content.json`;

      // Create download link
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);

      // Trigger download
      link.click();

      // Cleanup
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Show success message
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);

      console.log('Content exported successfully:', filename);
    } catch (err) {
      console.error('Export error:', err);
      alert('Export failed. Please try again.');
    } finally {
      setTimeout(() => setExporting(false), 500);
    }
  };

  return (
    <div className="content-exporter">
      {/* Export button */}
      <button
        className={buttonClass}
        onClick={handleExport}
        disabled={disabled || exporting || !pilotContent}
        aria-label="Export content as JSON"
      >
        {exporting ? (
          <>
            <span className="spinner-sm"></span>
            <span>Exporting...</span>
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              width="20"
              height="20"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
              />
            </svg>
            <span>Export Content</span>
          </>
        )}
      </button>

      {/* Success message */}
      {showSuccess && (
        <div className="toast info" role="status" aria-live="polite">
          <strong>Export successful!</strong>
          <p className="text-sm mt-1">Send this file to the league administrator.</p>
        </div>
      )}
    </div>
  );
};

export default ContentExporter;

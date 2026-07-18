/**
 * ContentImporter.js
 * Component for importing pilot content JSON files
 * Handles file selection, validation, and parsing
 */

import React, { useRef, useState } from 'react';
import { validatePilotContentSchema } from '../../utils/contentUtils';

const ContentImporter = ({ onImportSuccess, buttonClass = 'btn btn-primary' }) => {
  const fileInputRef = useRef(null);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Handle file selection and import
   */
  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Check file type
    if (!file.name.endsWith('.json')) {
      setError('Please select a valid JSON file');
      return;
    }

    setImporting(true);
    setError(null);

    try {
      // Read file content
      const fileContent = await file.text();

      // Parse JSON
      let jsonData;
      try {
        jsonData = JSON.parse(fileContent);
      } catch (parseError) {
        throw new Error('Invalid JSON format. Please check your file.');
      }

      // Validate schema
      const validation = validatePilotContentSchema(jsonData);
      if (!validation.valid) {
        throw new Error(
          `Invalid JSON schema:\n${validation.errors.join('\n')}\n\nPlease contact the administrator.`
        );
      }

      // Ensure arrays exist
      if (!jsonData.owned_cars) jsonData.owned_cars = [];
      if (!jsonData.owned_tracks) jsonData.owned_tracks = [];

      // Success
      console.log('Content imported successfully:', jsonData.pilot_name);
      onImportSuccess(jsonData);

      // Reset input
      event.target.value = '';
    } catch (err) {
      console.error('Import error:', err);
      setError(err.message);
    } finally {
      setImporting(false);
    }
  };

  /**
   * Trigger file input click
   */
  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="content-importer">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileSelect}
        className="hidden"
        aria-label="Import pilot content JSON file"
        style={{ display: 'none' }}
      />

      {/* Import button */}
      <button
        className={buttonClass}
        onClick={handleButtonClick}
        disabled={importing}
        aria-busy={importing}
      >
        {importing ? (
          <>
            <span className="spinner-sm"></span>
            <span>Importing...</span>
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
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <span>Import Content</span>
          </>
        )}
      </button>

      {/* Error message */}
      {error && (
        <div
          className="error-message mt-3 p-3 bg-red-900/30 border border-red-700 rounded-lg text-sm text-red-400"
          role="alert"
        >
          <strong className="font-semibold">Import failed:</strong>
          <p className="mt-1 whitespace-pre-line">{error}</p>
        </div>
      )}
    </div>
  );
};

export default ContentImporter;

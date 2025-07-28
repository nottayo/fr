import React from 'react';

export default function ConfirmDialog({open, text, onOk, onCancel}) {
  if (!open) return null;

  return (
    <div className="cb-confirm-backdrop">
      <div className="cb-confirm-modal">
        <p>{text}</p>
        <div className="btn-row">
          <button className="cb-btn cancel" onClick={onCancel}>
            Cancel
          </button>
          <button className="cb-btn ok" onClick={onOk}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
} 
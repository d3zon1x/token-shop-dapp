import React from "react";

export default function Modal({
  title = "",
  message = "",
  onClose = () => {},
  actions = null,
}) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal" 
        onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
        </div>

        <div className="modal-body">{message}</div>

        <div className="modal-footer">
          {actions ? (
            actions
          ) : (
            <button className="btn" onClick={onClose}>
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

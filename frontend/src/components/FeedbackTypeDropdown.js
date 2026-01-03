// src/components/FeedbackTypeDropdown.js
import React from "react";

const FEEDBACK_TYPES = [
  "Product/Service Feedback",
  "Staff Behavior Feedback",
  "Bug Report",
  "Feature Request",
  "Complaint",
  "Appreciation / Positive Feedback"
];

export default function FeedbackTypeDropdown({ value, onChange }) {
  return (
    <select value={value || ""} onChange={onChange} className="feedback-type-dropdown">
      <option value="">Select Feedback Type</option>
      {FEEDBACK_TYPES.map((t, i) => (
        <option key={i} value={t}>
          {i + 1}. {t}
        </option>
      ))}
    </select>
  );
}

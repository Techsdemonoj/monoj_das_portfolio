import { useState } from "react";

// Copy text to clipboard with fallback
export default function useCopy(showToast) {
  const [copiedField, setCopiedField] = useState(null);

  const markCopied = (fieldName) => {
    setCopiedField(fieldName);
    showToast(`${fieldName} copied to clipboard!`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleCopy = (text, fieldName) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => markCopied(fieldName));
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      markCopied(fieldName);
    }
  };

  return { copiedField, handleCopy };
}

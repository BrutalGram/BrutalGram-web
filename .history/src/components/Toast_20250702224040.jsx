import React, { useEffect, useState } from 'react';

export default function Toast({ show, message, onClose }) {
  const [visible, setVisible] = useState(false);
  const [localMessage, setLocalMessage] = useState(null);

  useEffect(() => {
    if (show && message) {
      setLocalMessage(message);
      setVisible(true);

      const timeout = setTimeout(() => {
        setVisible(false);
        setLocalMessage(null);
        onClose();
      }, 50000);

      return () => clearTimeout(timeout);
    } else if (!show && localMessage) {
      // 💥 Instantly hide
      setVisible(false);
      setLocalMessage(null);
      onClose();
    }
  }, [show, message]);

  if (!visible || !localMessage) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-[999]"
    >
      <div className="bg-brutalRed text-white px-6 py-4 rounded-lg border-2 border-white max-w-md w-full space-y-3 text-center">
        {typeof localMessage === 'string' ? <p>{localMessage}</p> : localMessage}
      </div>
    </div>
  );
}

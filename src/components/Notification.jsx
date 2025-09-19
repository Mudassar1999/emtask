/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { CheckCircle, XCircle, Info, AlertTriangle, X } from "lucide-react";

const Notification = ({ type = "info", message, duration = 3000, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger enter animation
    setVisible(true);

    // Auto-close after duration
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setVisible(false); // trigger exit
    setTimeout(onClose, 300); // wait for transition
  };

  const styles = {
    success: "bg-green-100 text-green-800 border-green-300",
    error: "bg-red-100 text-red-800 border-red-300",
    info: "bg-blue-100 text-blue-800 border-blue-300",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-300",
  };

  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <XCircle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
  };

  return (
    <div
      className={`
        fixed top-5 right-5 flex items-center gap-2 border px-4 py-3 rounded-xl shadow-md transition-all duration-300 ease-in-out
        ${visible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
        ${styles[type]}
      `}
    >
      {icons[type]}
      <span className="text-sm font-medium">{message}</span>
      <span
        onClick={handleClose}
        className="ml-2 text-gray-500 hover:text-gray-700 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </span>
    </div>
  );
};

export default Notification;

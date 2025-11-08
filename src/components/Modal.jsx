import { X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
const Modal = ({
  children,
  isOpen,
  onClose,
  title,
  hideHeader,
 
}) => {
  if (!isOpen) return null;
  const {isDarkMode}=useTheme()

  return (
    <div className="absolute inset-0 md:left-1/3 z-50 py-20  ">
      {/* Modal Container */}
      <div className={` px-8 py-4 max-w-lg ${isDarkMode? " bg-gray-500 text-black ":"bg-gray-900 text-white  "} rounded-lg shadow-lg shadow-gray-400 mb-8 `}>
        {/* Header */}
        {!hideHeader && (
          <div className="flex justify-between items-center px-4 py-4 border-b border-gray-700">
            <h3 className="text-lg font-medium">{title}</h3>
              {/* Close Button */}
              <button className=" " onClick={onClose}> <X size={32} className="animate-pulse  " /></button>
       
          </div>
        )}
        <div>{children}</div>

      </div>
   </div>
  );
};

export default Modal;

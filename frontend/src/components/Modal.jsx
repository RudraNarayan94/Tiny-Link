import { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}) => {
  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
      role="presentation"
    >
      {/* Backdrop with blur */}
      <div
        className="
          absolute
          inset-0
          bg-black
          bg-opacity-50
          backdrop-blur-sm
          transition-opacity
          duration-300
        "
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div
        className={`
          relative
          bg-white
          rounded-2xl
          shadow-xl
          w-full
          mx-4
          ${sizeClasses[size]}
          animate-in
          fade-in
          zoom-in
          duration-300
          max-h-[90vh]
          overflow-y-auto
        `}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white rounded-t-2xl">
            <h2
              id="modal-title"
              className="text-xl font-semibold text-gray-900"
            >
              {title}
            </h2>
            <button
              onClick={onClose}
              className="
                inline-flex
                items-center
                justify-center
                w-8
                h-8
                rounded-lg
                text-gray-500
                hover:bg-gray-100
                transition-colors
                duration-200
                hover:text-gray-700
                focus:outline-none
                focus:ring-2
                focus:ring-primary-500
                focus:ring-offset-2
              "
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="p-6">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="
            flex
            items-center
            justify-end
            gap-3
            px-6
            py-4
            border-t
            border-gray-200
            sticky
            bottom-0
            bg-white
            rounded-b-2xl
          ">
            {footer}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-in {
          animation: fadeIn 300ms ease-out, zoomIn 300ms ease-out;
        }

        .fade-in {
          animation: fadeIn 300ms ease-out;
        }

        .zoom-in {
          animation: zoomIn 300ms ease-out;
        }

        .duration-300 {
          animation-duration: 300ms;
        }
      `}</style>
    </div>
  );
};

export default Modal;

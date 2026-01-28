import { useState } from "react";
import { X, Link2 } from "lucide-react";

interface Props {
  onInsert: (text: string, url: string) => void;
  onClose: () => void;
}

const LinkModal = ({ onInsert, onClose }: Props) => {
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl bg-white/90 shadow-2xl p-6 animate-scaleIn">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
            <Link2 size={18} />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">
            Insert Link
          </h2>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-500">
              Display text
            </label>
            <input
              type="text"
              placeholder="Text to display"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="
                mt-1 w-full rounded-lg border border-gray-200
                px-3 py-2 text-sm
                outline-none transition
                focus:border-blue-500 focus:ring-2 focus:ring-blue-200
              "
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-500">
              URL
            </label>
            <input
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="
                mt-1 w-full rounded-lg border border-gray-200
                px-3 py-2 text-sm
                outline-none transition
                focus:border-blue-500 focus:ring-2 focus:ring-blue-200
              "
            />
          </div>

          <button
            onClick={() => onInsert(text || url, url)}
            disabled={!url}
            className="
              w-full mt-4 rounded-xl
              bg-blue-600 text-white py-2.5 text-sm font-medium
              hover:bg-blue-700 active:scale-[0.98]
              disabled:bg-gray-300 disabled:cursor-not-allowed
              transition-all
            "
          >
            Insert Link
          </button>
        </div>
      </div>

      {/* animation */}
      <style>{`
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.15s ease-out;
        }
      `}</style>
    </div>
  );
};

export default LinkModal;

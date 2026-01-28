import { useRef, useState } from "react";
import {
    Bold,
    Italic,
    Heading1,
    Heading2,
    List,
    Image as ImageIcon,
    Video,
    Link2,
    AlignLeft,
    AlignCenter,
    AlignRight,
    Trash2,
    Underline
} from "lucide-react";
import LinkModal from "./LinkModal";

const TextEditor = () => {
    const editorRef = useRef<any>(null);

    const colorRef = useRef<{ color: string }>({ color: "#000000" });
    const fontSizeRef = useRef<number>(3);
    const fontRef = useRef<string>("Arial");

    const savedSelection = useRef<Range | null>(null);

    const [showLinkModal, setShowLinkModal] = useState(false);

    const format = (command: string, value: any = null) => {
        editorRef.current?.focus();
        document.execCommand(command, false, value);
    };

    const handleColorChange = (e: any) => {
        const color = e.target.value;
        colorRef.current.color = color;
        format("foreColor", color);
        if (editorRef.current) {
            editorRef.current.style.caretColor = color;
        }
    };

    const handleFontSize = (size: number) => {
        fontSizeRef.current = size;
        format("fontSize", size);
    };

    const changeFont = (font: string) => {
        fontRef.current = font;
        format("fontName", font);
    };

    const addImage = (e: any) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => format("insertImage", reader.result);
        reader.readAsDataURL(file);
    };

    const addVideo = (e: any) => {
        const file = e.target.files[0];
        if (!file) return;

        const url = URL.createObjectURL(file);
        editorRef.current?.focus();
        document.execCommand(
            "insertHTML",
            false,
            `<video controls class="max-w-full rounded-xl my-4">
        <source src="${url}" type="${file.type}" />
      </video>`
        );
    };

    const openLinkModal = () => {
        editorRef.current?.focus();
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
            savedSelection.current = selection.getRangeAt(0);
        }
        setShowLinkModal(true);
    };

    const insertLink = (text: string, url: string) => {
        if (!savedSelection.current) return;

        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(savedSelection.current);

        document.execCommand(
            "insertHTML",
            false,
            `<a href="${url}" target="_blank" class="text-blue-600 underline hover:text-blue-800">${text}</a>`
        );

        setShowLinkModal(false);
    };


    const applyAlignment = (alignment: any) => {
        editorRef.current.focus();

        switch (alignment) {
            case "left":
                document.execCommand("justifyLeft");
                break;
            case "center":
                document.execCommand("justifyCenter");
                break;
            case "right":
                document.execCommand("justifyRight");
                break;
            default:
                break;
        }
    };


    const clearAllText = () => {
        if (!editorRef.current) return;

        editorRef.current.focus();
        editorRef.current.innerHTML = "";
    };



    return (
        <div className="h-screen bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center p-6">
            <div className="w-full max-w-6xl h-full bg-white/80 backdrop-blur rounded-2xl shadow-xl flex flex-col overflow-hidden">

                <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-white/70">
                    <h1 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        ✍️ Smart Editor
                    </h1>
                    <span className="text-xs text-gray-500 hidden sm:block">
                        Autosaved locally
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur border-b border-gray-200 sticky top-0 z-10">

                    <div className="flex bg-gray-100 rounded-xl p-1">
                        <button onClick={() => format("bold")} className="tool-btn cursor-pointer">
                            <Bold size={18} />
                        </button>

                        <button onClick={() => format("italic")} className="tool-btn cursor-pointer">
                            <Italic size={18} />
                        </button>

                        <button onClick={() => format("underline")} className="tool-btn cursor-pointer">
                            <Underline size={18} />
                        </button>
                    </div>


                    <div className="flex bg-gray-100 rounded-xl p-1">
                        <button onClick={() => format("formatBlock", "h1")} className="tool-btn cursor-pointer">
                            <Heading1 size={18} />
                        </button>
                        <button onClick={() => format("formatBlock", "h2")} className="tool-btn cursor-pointer">
                            <Heading2 size={18} />
                        </button>
                    </div>

                    <div className="flex bg-gray-100 rounded-xl p-1">
                        <button onClick={() => format("insertUnorderedList")} className="tool-btn cursor-pointer">
                            <List size={18} />
                        </button>
                    </div>

                    <div className="flex bg-gray-100 rounded-xl p-1 items-center">

                        <input
                            type="color"
                            defaultValue={colorRef.current.color}
                            onChange={handleColorChange}
                            className="w-8 h-8 cursor-pointer outline-none"
                            title="Text color"
                        />

                        <select
                            onChange={(e) => handleFontSize(Number(e.target.value))}
                            defaultValue={fontSizeRef.current}
                            className="h-9 px-2 text-sm  outline-none cursor-pointer"
                        >
                            <option value={2}>Small</option>
                            <option value={3}>Medium</option>
                            <option value={5}>Large</option>
                        </select>

                        <select
                            onChange={(e) => changeFont(e.target.value)}
                            defaultValue={fontRef.current}
                            className="h-9 px-2 text-sm bg-transparent outline-none cursor-pointer"
                        >
                            <option value="Arial">Arial</option>
                            <option value="Georgia">Georgia</option>
                            <option value="Times New Roman">Times</option>
                            <option value="Verdana">Verdana</option>
                            <option value="Courier New">Mono</option>
                        </select>

                        <div className="flex gap-1 ">
                            <button
                                onClick={() => applyAlignment("left")}
                                className="p-2 rounded hover:bg-gray-200 transition cursor-pointer"
                                title="Align left"
                            >
                                <AlignLeft size={18} />
                            </button>

                            <button
                                onClick={() => applyAlignment("center")}
                                className="p-2 rounded hover:bg-gray-200 transition cursor-pointer"
                                title="Align center"
                            >
                                <AlignCenter size={18} />
                            </button>

                            <button
                                onClick={() => applyAlignment("right")}
                                className="p-2 rounded hover:bg-gray-200 transition cursor-pointer"
                                title="Align right"
                            >
                                <AlignRight size={18} />
                            </button>
                        </div>

                        <button
                            onClick={clearAllText}
                            className="p-2 rounded hover:bg-red-100 text-red-600 transition cursor-pointer"
                            title="Clear all content"
                        >
                            <Trash2 size={18} />
                        </button>

                    </div>

                    <div className="flex bg-gray-100 rounded-xl p-1 ml-auto">
                        <button onClick={openLinkModal} className="tool-btn">
                            <Link2 size={18} />
                        </button>

                        <label className="tool-btn cursor-pointer">
                            <ImageIcon size={18} />
                            <input type="file" hidden accept="image/*" onChange={addImage} />
                        </label>

                        <label className="tool-btn cursor-pointer">
                            <Video size={18} />
                            <input type="file" hidden accept="video/*" onChange={addVideo} />
                        </label>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto px-10 py-8 bg-white">
                    <div
                        ref={editorRef}
                        contentEditable
                        className="
              min-h-full outline-none 
              prose prose-lg max-w-none 
              text-gray-900 
              selection:bg-blue-200
            "
                        suppressContentEditableWarning

                    />
                </div>
            </div>

            {showLinkModal && (
                <LinkModal
                    onInsert={insertLink}
                    onClose={() => setShowLinkModal(false)}
                />
            )}
        </div>
    );
};

export default TextEditor;

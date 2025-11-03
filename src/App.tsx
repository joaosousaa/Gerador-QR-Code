import { useState, useRef } from "react";
import QRCode from "react-qr-code";

const App: React.FC = () => {
  const [text, setText] = useState<string>("");
  const qrRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    if (!qrRef.current) return;

    const svg = qrRef.current.querySelector("svg");
    if (!svg) return;

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = "qrcode.png";
      a.click();
    };

    img.src = url;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-6">
      {/* Container principal */}
      <div className="flex flex-col items-center gap-8 bg-purple-50 p-8 rounded-xl shadow-md w-full max-w-4xl">

        {/* Título responsivo */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-purple-800 text-center">
          Gerador de QR Code
        </h1>

        {/* Container principal input + QR Code */}
        <div className="flex flex-col md:flex-row items-center gap-8 w-full">

          {/* Input e botão */}
          <div className="flex flex-col gap-4 flex-1">
            <label className="text-sm sm:text-base md:text-lg lg:text-xl text-purple-700 font-medium">
              Insira o link ou texto para gerar seu QR Code
            </label>
            <input
              type="text"
              placeholder="Ex: https://exemplo.com"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="px-4 py-3 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm sm:text-base"
            />
            <button
              onClick={handleDownload}
              disabled={!text}
              className={`px-6 py-3 rounded-lg shadow text-white text-sm sm:text-base transition-colors ${text ? "bg-purple-600 hover:bg-purple-700" : "bg-purple-300 cursor-not-allowed"}`}
            >
              Baixar QR Code
            </button>
          </div>

          {/* QR Code com pré-visualização */}
          <div className="flex flex-col items-center">
            <div
              ref={qrRef}
              className="p-4 bg-white rounded-lg flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80"
            >
              <QRCode
                value={text || " "}
                size={256}
                className={`${text ? "opacity-100" : "opacity-40"}`}
              />
            </div>
            {!text && (
              <span className="mt-3 text-purple-400 text-center text-sm sm:text-base">
                Pré-visualização do QR Code
              </span>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;

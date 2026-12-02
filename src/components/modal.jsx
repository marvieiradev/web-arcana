import { CircleX } from "lucide-react";

export default function Modal({ visible, onClose, data }) {
  const handleOnClose = (e) => {
    if (e.target.id === "container") onClose();
  };
  if (!visible) return null;

  return (
    <div
      onClick={handleOnClose}
      className="fixed top-0 z-30 inset-0 bg-opacity-50 backdrop-blur-md flex justify-center items-center"
    >
      <div className="bg-night border-2 border-gold/50 w-full max-w-200 p-2 m-6">
        <div onClick={onClose}>
          <div className="flex justify-end z-31">
            <button className="no-title text-base lg:text-lg text-muted-2 px-2 mb-2 cursor-pointer">
              <CircleX />
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row px-2 lg:space-x-6 lg:px-6 mb-6">
          <div className="flex flex-col items-center justify-center md:justify-start">
            <img
              src={data.imageCard}
              alt={data.nome}
              className="h-60 w-35 lg:h-80 lg:w-50"
            />
          </div>

          <div className="flex flex-col p-4 space-y-4 md:justify-start">
            <h1 className="text-2xl text-center md:text-start font-bold text-white lg:text-3xl font-playfair">
              <em>{data.nome}</em>
            </h1>
            <p className="text-xs text-center md:text-start lg:text-base text-gold uppercase">
              Arcano {data.arcano}
            </p>
            <p className="text-xs lg:text-base text-muted text-center md:text-start">{`${data.palavrasChave[0]} • ${data.palavrasChave[1]} • ${data.palavrasChave[2]}`}</p>
            <p className="text-md text-blue-muted md:text-lg text-center md:text-start max-w-150">
              {data.significado}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

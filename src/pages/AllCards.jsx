import { ARCANOS } from "../data/arcanos.js";

export default function AllCards() {
  return (
    <div className="flex flex-col min-h-screen max-w-300 gap-6 mt-4 mb-6">
      <h1 className="text-2xl md:text-4xl font-bold text-white font-playfair">Todas as cartas</h1>
      <div className="w-full flex flex-wrap justify-center gap-4">
        {ARCANOS.map((arcano) => (
          <div
            key={arcano.id}
            data={arcano}
            className="flex flex-col items-center justify-center gap-2 w-40 bg-purple/10 p-4 rounded-xl hover:scale-105 cursor-pointer"
          >
            <img
              src={arcano.imageCard}
              alt={arcano.nome}
              className="w-30 card-appear"
            />
            <h3 className="text-xs text-center text-gold uppercase">
              {arcano.nome}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

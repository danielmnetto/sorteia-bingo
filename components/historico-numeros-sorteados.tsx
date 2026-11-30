"use client";

import { cn } from "@/lib/utils";
import { useBingoContext } from "./context/bingo-context";

const HistoricoNumerosSorteados = () => {
  const { numerosSorteados } = useBingoContext();

  return (
    numerosSorteados.length > 1 && (
      <div className="flex flex-col gap-4">
        <p className="text-3xl font-bold text-primary text-center underline">
          Histórico
        </p>
        <div className="max-h-124 grid grid-cols-4 gap-2 overflow-auto">
          {numerosSorteados.slice(1).map((numero: number, index: number) => (
            <div
              key={`bingo-history-${index}-${numero}`}
              className={cn(
                "p-3 border-2 border-cartela-borda-sorteado bg-cartela-fundo-sorteado rounded-full select-none",
              )}
            >
              <p
                className={cn(
                  "text-3xl text-center text-cartela-texto-sorteado font-bold",
                )}
              >
                {numero.toString().padStart(2, "0")}
              </p>
            </div>
          ))}
        </div>
      </div>
    )
  );
};

export default HistoricoNumerosSorteados;

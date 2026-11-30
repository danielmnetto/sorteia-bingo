"use client";

import { cn } from "@/lib/utils";
import { useBingoContext } from "./context/bingo-context";

const MAX_NUMEROS_HISTORICO = 32;

const HistoricoNumerosSorteados = () => {
  const { numerosSorteados } = useBingoContext();

  return (
    <div className="grid grid-cols-4 gap-2">
      {numerosSorteados
        .slice(1, MAX_NUMEROS_HISTORICO + 1)
        .map((numero: number, index: number) => (
          <div
            key={`bingo-history-${index}-${numero}`}
            className={cn(
              "p-3 border-2 border-cartela-borda-sorteado bg-cartela-fundo-sorteado rounded-full",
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
  );
};

export default HistoricoNumerosSorteados;

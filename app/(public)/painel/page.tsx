import { Metadata } from "next";
import HistoricoNumerosSorteados from "@/components/historico-numeros-sorteados";
import PainelNumeroDaVez from "@/components/painel-numero-da-vez";
import TabelaDeNumeros from "@/components/tabela-numeros";

export const metadata: Metadata = {
  title: "Painel de números"
}

const Painel = () => {
  return (
    <div className="h-dvh bg-slate-200">
      <div className="w-full h-full flex gap-6 px-8 py-4">
        <div className="w-full h-full overflow-auto">
          <TabelaDeNumeros />
        </div>
        <div className="w-96 flex flex-col gap-4 items-center">
          <PainelNumeroDaVez />
          <HistoricoNumerosSorteados />
        </div>
      </div>
    </div>
  );
};

export default Painel;

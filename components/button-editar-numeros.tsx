"use client";

import { CheckIcon, PencilIcon } from "lucide-react";
import { Button } from "./ui/button";
import { useBingoContext } from "./context/bingo-context";

const ButtonEditarNumeros = () => {
  const { editarNumerosAtivo, setEditarNumerosAtivo } = useBingoContext();

  const onClick = () => {
    setEditarNumerosAtivo(!editarNumerosAtivo);
  };

  return (
    <Button variant="outline" size="lg" onClick={onClick}>
      {editarNumerosAtivo ? (
        <>
          <CheckIcon className="size-5" />
          <span>Fechar edição de números</span>
        </>
      ) : (
        <>
          <PencilIcon className="size-5" />
          <span>Editar números</span>
        </>
      )}
    </Button>
  );
};

export default ButtonEditarNumeros;

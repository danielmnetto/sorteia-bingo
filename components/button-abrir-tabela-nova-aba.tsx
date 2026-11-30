"use client";

import { ExternalLinkIcon } from "lucide-react";
import { Button } from "./ui/button";

const ButtonAbrirTabelaNovaAba = () => {
  const onClick = () => {
    window.open("/painel", "_blank");
  };

  return (
    <Button variant="outline" onClick={onClick}>
      <ExternalLinkIcon className="size-6" />
      <span>Abrir tabela de números numa nova aba</span>
    </Button>
  );
};

export default ButtonAbrirTabelaNovaAba;

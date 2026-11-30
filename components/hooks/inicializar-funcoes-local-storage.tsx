"use client";

import { useEffect, useState } from "react";
import { useBingoContext } from "../context/bingo-context";

const STORAGE_KEY_NUMEROS = "sorteia-bingo-numeros";
const STORAGE_KEY_CONFIG_LOCAL = "sorteia-bingo-config";
const CANAL_SINCRONIZACAO = "sorteia-bingo-canal-sincronizacao";

type MensagemCanalSincronizacao = {
  numeroSorteado?: number | null;
  numerosSorteados: number[];
  qtdeNumeros?: number;
};

const inicializarFuncoesLocalStorage = () => {
  const {
    canalSincronizacao,
    minNumbers,
    maxNumbers,
    numerosSorteados,
    numeroSorteado,
    qtdeNumeros,
    vivaVozAtivada,
    setNumerosSorteados,
    setNumeroSorteado,
    setQtdeNumeros,
    setVivaVozAtivada,
  } = useBingoContext();

  const [dadosCarregados, setDadosCarregados] = useState<boolean>(false);

  const salvarNumerosSorteadosNoStorage = () => {
    const data = {
      numerosSorteados,
      numeroSorteado,
    };
    localStorage.setItem(STORAGE_KEY_NUMEROS, JSON.stringify(data));
  };

  const salvarConfigNoStorage = () => {
    const config = {
      qtdeNumeros,
      vivaVozAtivada,
    };
    localStorage.setItem(STORAGE_KEY_CONFIG_LOCAL, JSON.stringify(config));
  };

  const carregarNumerosSorteadosDoStorage = () => {
    const data = localStorage.getItem(STORAGE_KEY_NUMEROS);

    if (data) {
      const { numerosSorteados, numeroSorteado } = JSON.parse(data);
      setNumerosSorteados(numerosSorteados);
      setNumeroSorteado(numeroSorteado);
    }
  };

  const carregarConfigDoStorage = () => {
    const config = localStorage.getItem(STORAGE_KEY_CONFIG_LOCAL);

    if (config) {
      let { qtdeNumeros, vivaVozAtivada } = JSON.parse(config);

      qtdeNumeros = Math.min(Math.max(qtdeNumeros, minNumbers), maxNumbers);
      vivaVozAtivada = Boolean(vivaVozAtivada);

      setQtdeNumeros(qtdeNumeros);
      setVivaVozAtivada(vivaVozAtivada);
    }
  };

  const tratarMensagemCanalSincronizacao = (
    mensagem: MensagemCanalSincronizacao,
  ) => {
    const numeroSorteado = mensagem.numeroSorteado;
    const numerosSorteados = mensagem?.numerosSorteados;
    const qtdeNumeros = mensagem?.qtdeNumeros;

    console.log("mensagem recebida do canal de sincronização:", mensagem);

    if (numeroSorteado != undefined) setNumeroSorteado(numeroSorteado);
    if (Array.isArray(numerosSorteados)) setNumerosSorteados(numerosSorteados);
    if (qtdeNumeros != undefined) setQtdeNumeros(qtdeNumeros);
  };

  useEffect(() => {
    carregarNumerosSorteadosDoStorage();
    carregarConfigDoStorage();
    setDadosCarregados(true);

    const novoCanalSincronizacao = new BroadcastChannel(CANAL_SINCRONIZACAO);

    canalSincronizacao.current = novoCanalSincronizacao;
    novoCanalSincronizacao.onmessage = (e) =>
      tratarMensagemCanalSincronizacao(e.data as MensagemCanalSincronizacao);

    return () => novoCanalSincronizacao.close();
  }, []);

  useEffect(() => {
    if (!dadosCarregados) return;
    salvarNumerosSorteadosNoStorage();
    salvarConfigNoStorage();
  }, [
    dadosCarregados,
    numerosSorteados,
    numeroSorteado,
    qtdeNumeros,
    vivaVozAtivada,
  ]);
};

export default inicializarFuncoesLocalStorage;
export type { MensagemCanalSincronizacao };

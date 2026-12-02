export function getZonaClassificacao(posicao, faixa) {
  const faixaNormalizada = typeof faixa === "string"
    ? faixa.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    : ""

  if (/rebaix|descens|elimin/.test(faixaNormalizada)) {
    return { row: "border-l-4 border-red-500", text: "text-red-400" }
  }
  if (/sul.?americana|sudamericana|sula/.test(faixaNormalizada)) {
    return { row: "border-l-4 border-amber-400", text: "text-amber-400" }
  }
  if (/pre.?libert|pre.?libertadores/.test(faixaNormalizada)) {
    return { row: "border-l-4 border-green-500", text: "text-green-400" }
  }
  if (/libert|champions|classific|avanca/.test(faixaNormalizada)) {
    return { row: "border-l-4 border-sky-500", text: "text-sky-400" }
  }
  if (faixaNormalizada) {
    return { row: "", text: "text-zinc-300" }
  }

  if (!posicao) return { row: "", text: "text-zinc-300" }
  if (posicao <= 4) return { row: "border-l-4 border-sky-500", text: "text-sky-400" }
  if (posicao === 5) return { row: "border-l-4 border-green-500", text: "text-green-400" }
  if (posicao <= 11) return { row: "border-l-4 border-amber-400", text: "text-amber-400" }
  if (posicao >= 17) return { row: "border-l-4 border-red-500", text: "text-red-400" }

  return { row: "", text: "text-zinc-300" }
}

import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.40.24:0',
  releaseNotes: {
    en_US:
      'Updated Ollama to 0.40.24. Adds support for new models including MolmoWeb2, Nemotron 3.5 Decision and Clef 2, makes tool calling more reliable through the OpenAI-compatible API, and reports an error when a reply is cut off instead of showing it as complete. Full notes: https://github.com/ollama/ollama/releases/tag/v0.40.24',
    es_ES:
      'Ollama actualizado a 0.40.24. Añade compatibilidad con nuevos modelos como MolmoWeb2, Nemotron 3.5 Decision y Clef 2, hace más fiables las llamadas a herramientas mediante la API compatible con OpenAI e informa de un error cuando una respuesta se corta, en lugar de mostrarla como completa. Notas completas: https://github.com/ollama/ollama/releases/tag/v0.40.24',
    de_DE:
      'Ollama auf 0.40.24 aktualisiert. Unterstützt neue Modelle wie MolmoWeb2, Nemotron 3.5 Decision und Clef 2, macht Tool-Aufrufe über die OpenAI-kompatible API zuverlässiger und meldet einen Fehler, wenn eine Antwort abgeschnitten wird, statt sie als vollständig anzuzeigen. Vollständige Hinweise: https://github.com/ollama/ollama/releases/tag/v0.40.24',
    pl_PL:
      'Zaktualizowano Ollama do wersji 0.40.24. Dodaje obsługę nowych modeli, w tym MolmoWeb2, Nemotron 3.5 Decision i Clef 2, zwiększa niezawodność wywołań narzędzi przez API zgodne z OpenAI oraz zgłasza błąd, gdy odpowiedź zostanie ucięta, zamiast pokazywać ją jako kompletną. Pełne informacje: https://github.com/ollama/ollama/releases/tag/v0.40.24',
    fr_FR:
      'Mise à jour d’Ollama vers 0.40.24. Prend en charge de nouveaux modèles, dont MolmoWeb2, Nemotron 3.5 Decision et Clef 2, fiabilise les appels d’outils via l’API compatible OpenAI et signale une erreur lorsqu’une réponse est tronquée au lieu de l’afficher comme complète. Notes complètes : https://github.com/ollama/ollama/releases/tag/v0.40.24',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

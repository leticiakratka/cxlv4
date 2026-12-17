const LINK_PRESENTE = "https://chk.eduzz.com/srf2eoam";
const LINK_NORMAL = "https://chk.eduzz.com/4rd6sd34";
const JANELA_MS = 31 * 60 * 1000; // 30 min + 1 de folga

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/presente-seguidor") {
      const tParam = url.searchParams.get("t");
      // "t" vem do campo presente_hora (tipo Data e Hora) do ManyChat, ex: 2026-11-16T16:30:00+00:00
      const t = tParam === null ? NaN : Date.parse(tParam);
      const destino =
        Number.isFinite(t) && Date.now() - t > JANELA_MS
          ? LINK_NORMAL
          : LINK_PRESENTE;

      return Response.redirect(destino, 302);
    }

    return env.ASSETS.fetch(request);
  },
};

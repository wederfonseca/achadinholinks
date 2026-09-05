/* TESTE TEMPORARIO — 2026-09-05. APAGAR depois.
 *
 * Existe para responder UMA pergunta, e so ela: o iOS abre o WhatsApp direto quando o
 * botao da landing aponta para OUTRO dominio, e mostra a notificacao quando aponta para
 * o proprio?
 *
 * Ele testou tres caminhos no aparelho:
 *   - colando `nossolareconomico.netlify.app/g` na barra  -> notificacao
 *   - colando `sndflw.com/i/...` na barra                 -> notificacao
 *   - pelo caminho do concorrente (links -> outro dominio -> botao -> sndflw) -> ABRE DIRETO
 *
 * A diferenca estrutural que sobrou depois de descartar cabecalho e destino: o botao
 * deles aponta para um dominio DIFERENTE do da pagina; o nosso aponta para o proprio
 * site (`href="/g"`). Este arquivo e a metade "outro dominio" do experimento.
 *
 * Nao le Upstash, nao conta clique, nao avisa ninguem: e um 302 seco para o convite do
 * grupo #010, que e o mesmo destino que o `/g` de producao entrega hoje. Menos coisa no
 * meio, menos duvida sobre o que causou o resultado.
 */
const CONVITE = "https://chat.whatsapp.com/DwfeJvVglDeJ2Dei1XainK";

export default async () => new Response(null, {
  status: 302,
  headers: {
    Location: CONVITE,
    "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
  }
});

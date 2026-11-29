// سيرفر ريلاي بسيط: بيبعت أي رسالة لكل اللي في نفس الغرفة
export class Room {
  constructor(state) { this.state = state; }
  async fetch() {
    const pair = new WebSocketPair();
    this.state.acceptWebSocket(pair[1]);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }
  webSocketMessage(ws, msg) {
    for (const o of this.state.getWebSockets()) if (o !== ws) { try { o.send(msg); } catch {} }
  }
}
export default {
  async fetch(req, env) {
    if (req.headers.get("Upgrade") !== "websocket") return new Response("uno relay ok");
    const room = new URL(req.url).searchParams.get("r") || "x";
    return env.ROOM.get(env.ROOM.idFromName(room)).fetch(req);
  },
};

const socketUrl = `${window.location.protocol === "https:" ? "wss" : "ws"}://${window.location.hostname}:8000/ws/live`;

export function connectWebSocket(onMessage) {
  const ws = new WebSocket(socketUrl);
  ws.onopen = () => console.log("Connected to live arbitrage socket");
  ws.onmessage = (event) => {
    try {
      const payload = JSON.parse(event.data);
      onMessage(payload);
    } catch (error) {
      console.error(error);
    }
  };
  ws.onclose = () => console.log("Websocket closed");
  ws.onerror = (error) => console.error("WebSocket error", error);
  return ws;
}

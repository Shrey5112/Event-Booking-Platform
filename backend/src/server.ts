import "dotenv/config";

import http from "http";
import app from "./index";
import { initSocket } from "./realtime/socket";

const httpServer = http.createServer(app);

// Socket.IO is kept for local development. Vercel's serverless HTTP functions
// do not provide a persistent WebSocket server.
const { emitBookingUpdate } = initSocket(httpServer);

declare global {
  // eslint-disable-next-line no-var
  var emitBookingUpdate:
    | ((payload: {
        userId: string;
        bookingId: string;
        status: "pending" | "confirmed" | "cancelled";
        eventId: string;
        action: "created" | "updated";
      }) => void)
    | undefined;
}

global.emitBookingUpdate = emitBookingUpdate;

const PORT = Number(process.env.PORT) || 3000;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

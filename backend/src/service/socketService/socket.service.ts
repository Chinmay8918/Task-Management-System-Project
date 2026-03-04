// import { Server } from "socket.io";
// import http from "http";

// class SocketService {
//   private io: Server | null = null;

//   // Initialize socket
//   public init(server: http.Server) {
//     this.io = new Server(server, {
//       cors: {
//         origin: "*",
//         methods: ["GET", "POST"],
//       },
//     });

//     this.io.on("connection", (socket) => {
//       console.log("Socket connected:", socket.id);

//       socket.on("disconnect", () => {
//         console.log("Socket disconnected:", socket.id);
//       });
//     });
//   }

//   // Get io instance anywhere
//   public getIO(): Server {
//     if (!this.io) {
//       throw new Error("Socket.io not initialized!");
//     }
//     return this.io;
//   }
// }

// export const socketService = new SocketService();



import { Server } from "socket.io";
import http from "http";

export class SocketService {
  private static io: Server;
  private static onlineUsers: Map<string, string> = new Map();

  static init(server: http.Server) {
    this.io = new Server(server, {
      cors: {
        origin: "http://localhost:3000",
        credentials: true,
      },
    });

    this.io.on("connection", (socket) => {
      console.log("Socket connected:", socket.id);

      socket.on("register", (userId: string) => {
        this.onlineUsers.set(userId, socket.id);
        console.log("User registered:", userId);
      });

      socket.on("disconnect", () => {
        for (const [userId, socketId] of this.onlineUsers.entries()) {
          if (socketId === socket.id) {
            this.onlineUsers.delete(userId);
            break;
          }
        }
      });
    });
  }

  static notifyUser(userId: string, event: string, data: any) {
    const socketId = this.onlineUsers.get(userId);

    if (socketId && this.io) {
      this.io.to(socketId).emit(event, data);
    }
  }
}
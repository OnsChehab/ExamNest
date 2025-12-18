import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class VehiculesGateway {
  @WebSocketServer()
  server: Server;

  notifyUnavailable(payload: any) {
    this.server.emit('vehicule_unavailable', payload);
  }
}

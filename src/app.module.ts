import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Vehicule } from './vehicules/vehicule.entity';
import { VehiculesModule } from './vehicules/vehicules.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatGateway } from './messages/chat/chat.gateway';

@Module({
  controllers: [AppController],
  providers: [AppService, ChatGateway],
  imports: [
    TypeOrmModule.forRoot({
      type: 'mongodb',
      host: 'localhost',
      port: 27017,
      database: 'locationA',
      entities: [Vehicule],
      synchronize: true,
    }),
    VehiculesModule,
  ],
})
export class AppModule {}

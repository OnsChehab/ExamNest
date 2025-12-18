import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { VehiculesService } from './vehicules.service';
import { VehiculesController } from './vehicules.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vehicule } from  './vehicule.entity'
import { VehiculesGateway } from './vehicules.gateway';
import { VehiculeValidateMiddleware } from './middleware/vehicule-validate.middleware';

@Module({
  imports: [TypeOrmModule.forFeature([Vehicule])],
  providers: [VehiculesService,VehiculesGateway],
  controllers: [VehiculesController]
})
export class VehiculesModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(VehiculeValidateMiddleware).forRoutes('vehicules/create');
  }
}

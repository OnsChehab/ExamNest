import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ObjectId } from 'typeorm';
import { VehiculesService } from './vehicules.service';
import { VehiculesGateway } from './vehicules.gateway';
import { UpdateVehiculeDto } from './dto/update-vehicule.dto';
import { CreateVehiculeDto } from './dto/create-vehicule.dto';

@Controller('/vehicules')
export class VehiculesController {
  constructor(
    private readonly vehService: VehiculesService,
    private readonly vehGateway: VehiculesGateway,
  ) {}

  @Post('/create')
  create(@Body() body: CreateVehiculeDto) {
    return this.vehService.createVehicule(body);
  }

  @Get('/showVehicules')
  findAll() {
    return this.vehService.findAll();
  }

  @Get('/showVehicules/:id')
  findOne(@Param('id') id: ObjectId) {
    return this.vehService.findById(id);
  }

  @Delete('/DeleteVehicule/:id')
  remove(@Param('id') id: ObjectId) {
    return this.vehService.deleteVehicule(id);
  }

  @Put('/UpdateVehicule/:id')
  async update(@Param('id') id: ObjectId, @Body() body: UpdateVehiculeDto) {
    const before = await this.vehService.findById(id);
    const updated = await this.vehService.updateVehicule(id, body);
    
    return updated;
  }

  @Get('/search')
  search(@Query('brand') brand: string, @Query('model') model: string) {
    return this.vehService.search(brand, model);
  }

  @Post('/calculateRent/:id')
  calculate(@Param('id') id: ObjectId, @Body() body: { days: number }) {
    return this.vehService.calculateRent(id, body.days);
  }

  @Get('/recent')
  recent() {
    return this.vehService.recent();
  }

  @Get('/total')
  totalAvailable() {
    return this.vehService.totalAvailable();
  }
}

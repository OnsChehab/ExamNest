import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository, ObjectId } from 'typeorm';
import { Vehicule } from './vehicule.entity';

@Injectable()
export class VehiculesService {
  constructor(
    @InjectRepository(Vehicule)
    private readonly vehRepo: MongoRepository<Vehicule>,
  ) {}

  async createVehicule(data: Partial<Vehicule>) {
    const v = this.vehRepo.create(data);
    return this.vehRepo.save(v);
  }

  async findAll() {
    return this.vehRepo.find();
  }

  async findById(id: ObjectId) {
    const v = await this.vehRepo.findOneBy({ _id: id as any });
    if (!v) throw new NotFoundException('Vehicule not found');
    return v;
  }

  async deleteVehicule(id: ObjectId) {
    const existing = await this.findById(id);
    await this.vehRepo.delete(existing.id as any);
    return 'deleted';
  }

  async updateVehicule(id: ObjectId, data: Partial<Vehicule>) {
    await this.findById(id);
    await this.vehRepo.update(id as any, data);
    return this.vehRepo.findOneBy({ _id: id as any });
  }

  async search(brand: string, model: string) {
    return this.vehRepo.find({ where: { brand, model } as any });
  }

  async recent() {
    // year > 2020
    return this.vehRepo.find({ where: { year: { $gt: 2020 } } as any });
  }

  async totalAvailable() {
    // nombre total de véhicules disponibles
    return this.vehRepo.count({ where: { available: true } as any });
  }

  async calculateRent(id: ObjectId, days: number) {
    if (!days || days <= 0) throw new BadRequestException('days must be > 0');
    const v = await this.findById(id);
    return { id: v.id, days, total: v.pricePerDay * days };
  }
}

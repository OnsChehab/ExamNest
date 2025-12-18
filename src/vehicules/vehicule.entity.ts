import { Column, Entity, ObjectId, ObjectIdColumn } from 'typeorm';

@Entity()
export class Vehicule {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  brand: string;

  @Column()
  model: string;

  @Column()
  year: number;

  @Column()
  pricePerDay: number;

  @Column({ default: true })
  available: boolean;
}

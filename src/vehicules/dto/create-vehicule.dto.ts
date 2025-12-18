import { IsBoolean, IsNotEmpty, IsNumber, IsPositive, IsString, Min } from 'class-validator';

export class CreateVehiculeDto {
  @IsString()
  @IsNotEmpty()
  brand: string;

  @IsString()
  @IsNotEmpty()
  model: string;

  @IsNumber()
  @Min(2000, { message: 'year must be >= 2000' })
  year: number;

  @IsNumber()
  @IsPositive({ message: 'pricePerDay must be positive' })
  pricePerDay: number;

  @IsBoolean()
  available: boolean;
}

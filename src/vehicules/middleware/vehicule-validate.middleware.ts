import { BadRequestException, Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class VehiculeValidateMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    const { year, pricePerDay } = req.body;

    if (year === undefined || pricePerDay === undefined) {
      throw new BadRequestException('year and pricePerDay required');
    }

    if (Number(year) < 2000) {
      throw new BadRequestException('year must be >= 2000');
    }

    if (Number(pricePerDay) <= 0) {
      throw new BadRequestException('pricePerDay must be positive');
    }

    next();
  }
}

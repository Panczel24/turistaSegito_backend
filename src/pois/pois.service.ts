import { Injectable } from '@nestjs/common';
import { CreatePoisDto } from './dto/create-pois.dto.js';
import { UpdatePoisDto } from './dto/update-pois.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoisService {
  constructor(private readonly db: PrismaService) { }

  create(createPoisDto: CreatePoisDto) {
    return this.db.poi.create({data: createPoisDto});
  }

  findAll() {
    return `This action returns all pois`;
  }

  findOne(id: number) {
    return `This action returns a #${id} pois`;
  }

  update(id: number, updatePoisDto: UpdatePoisDto) {
    return this.db.poi.update({
      data:updatePoisDto,
      where:{id}
    });
  }

  remove(id: number) {
    return `This action removes a #${id} pois`;
  }
}

import { Injectable } from '@nestjs/common';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TownsService {

  constructor(private readonly db: PrismaService) { }

  create(createTownDto: CreateTownDto) {
    return this.db.town.create({ data: createTownDto });
  }

  findAll() {
    return `This action returns all towns`;
  }

  findOne(id: number) {
    return `This action returns a #${id} town`;
  }

  update(id: number, updateTownDto: UpdateTownDto) {
    return this.db.town.update({ data: updateTownDto, where: { id } })
  }

  remove(id: number) {
    return `This action removes a #${id} town`;
  }
}

import { Injectable } from '@nestjs/common';
import { CreatePoitypeDto } from './dto/create-poitype.dto.js';
import { UpdatePoitypeDto } from './dto/update-poitype.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoitypesService {

  constructor(private readonly db: PrismaService){}
  create(createPoitypeDto: CreatePoitypeDto) {
    return this.db.poiType.create({data:createPoitypeDto});
  }

  findAll() {
    return `This action returns all poitypes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} poitype`;
  }

  update(id: number, updatePoitypeDto: UpdatePoitypeDto) {
    return this.db.poiType.update({
      data:updatePoitypeDto,
      where:{id}
    });
  }

  remove(id: number) {
    return `This action removes a #${id} poitype`;
  }
}

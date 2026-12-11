import { PartialType } from '@nestjs/mapped-types';
import { CreateTownDto } from './create-town.dto.js';
import { IsInt, IsString, Min } from 'class-validator';

export class UpdateTownDto extends PartialType(CreateTownDto) {

    @IsString()
    @Min(2)
    name: string

    @IsInt()
    @Min(2)
    population: number;

    @IsString()
    @Min(3)
    area: string






}

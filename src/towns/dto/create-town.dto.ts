import { IsInt, IsString, Min, MinLength } from "class-validator";

export class CreateTownDto {

    @IsString()
    @MinLength(2)
    name: string

    @IsInt()
    @Min(2)
    population: number;

    @IsString()
    @MinLength(3)
    area: string



}

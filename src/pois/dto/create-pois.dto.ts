import {  IsInt, IsNumber, IsString, Max, Min, MinLength } from "class-validator";
import { PoiType } from "../../generated/prisma/client.js";

export class CreatePoisDto {
    @IsString()
    @MinLength(3)
    name: string;

    @IsNumber()
    @Min(-90)
    @Max(90)
    latitude: number;

    @IsNumber()
    @Min(-180)
    @Max(180)
    longitude: number;

    @IsInt()
    @Min(1)
    townId: number;

    // @IsInt()
    // @Min(1)
    // typeId: number;

    @IsInt()
    poiTypeId: number
}

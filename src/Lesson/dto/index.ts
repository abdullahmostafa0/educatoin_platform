import { IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { Type } from "class-transformer";
import { Types } from "mongoose";

export class CreateLessonDTO {
    @IsString()
    @IsNotEmpty()
    @IsMongoId()
    course: Types.ObjectId

    @IsString()
    title: string

    @Type(() => Number)
    @IsNumber()
    @IsNotEmpty()
    sequence: number

    @IsOptional()
    @IsMongoId()
    quiz: Types.ObjectId


}

export class UpdateLessonDTO {
    @IsOptional()
    @IsString()
    title?: string

    @IsOptional()
    @IsMongoId()
    @Type(() => Types.ObjectId)
    quiz?: Types.ObjectId

    @IsOptional()
    @IsNumber()
    sequence?: number

    @IsOptional()
    @IsMongoId()
    @Type(() => Types.ObjectId)
    course?: Types.ObjectId
}
import { IsBoolean, IsMongoId, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { Types } from "mongoose";
import { IImage } from "src/DB/models/Teacher/teacher.model";

export class CreateCourseDTO {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(100)
    title: string

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(1000)
    description: string


    @IsOptional()
    @IsMongoId({ each: true })
    lessons?: Types.ObjectId[]

    @IsNotEmpty()
    grade: number

    @IsOptional()
    @IsObject()
    image?: IImage
}

export class UpdateCourseDTO {
    @IsOptional()
    @IsString()
    @MinLength(3)
    @MaxLength(100)
    title?: string

    @IsOptional()
    @IsString()
    @MinLength(10)
    @MaxLength(1000)
    description?: string


    @IsOptional()
    @IsMongoId({ each: true })
    lessons?: string[]

    @IsOptional()
    @IsBoolean()
    isVisible?: boolean
}



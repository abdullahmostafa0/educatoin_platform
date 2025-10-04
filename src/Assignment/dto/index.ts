import { IsMongoId, IsNotEmpty, IsOptional, IsString, IsNumber, Min, Max, IsObject } from "class-validator";
import { Types } from "mongoose";
import { IImage } from "src/DB/models/Teacher/teacher.model";

export class UploadAssignmentDTO {
    @IsMongoId()
    @IsNotEmpty()
    lesson: Types.ObjectId;

}

export class AddFeedbackDTO {
    @IsString()
    @IsOptional()
    feedback?: string;

    @IsNumber()
    @IsOptional()
    @Min(0)
    @Max(100)
    grade?: number;
}

export class AssignmentResponseDTO {
    _id: Types.ObjectId;
    student: Types.ObjectId;
    lesson: Types.ObjectId;
    fileUrl: {
        secure_url: string;
        public_id: string;
    };
    feedback?: string;
    grade?: number;
    submittedAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

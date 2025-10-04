import { IsArray, IsBoolean, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested, IsEnum } from "class-validator";
import { Type } from "class-transformer";
import { Types } from "mongoose";
import { QuestionType } from "src/DB/models/Quiz/quiz.model";

export class CreateQuestionDTO {
    @IsEnum(QuestionType)
    @IsNotEmpty()
    type: QuestionType;

    @IsString()
    @IsNotEmpty()
    question: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    options?: string[];

    @IsString()
    @IsNotEmpty()
    correctAnswer: string;
}

export class CreateQuizDTO {
    @IsMongoId()
    @IsNotEmpty()
    lesson: Types.ObjectId;

    @IsNumber()
    @IsOptional()
    passingGrade?: number;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateQuestionDTO)
    questions: CreateQuestionDTO[];
}

export class UpdateQuizDTO {
    @IsOptional()
    @IsNumber()
    passingGrade?: number;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateQuestionDTO)
    questions?: CreateQuestionDTO[];
}

export class SubmitAnswerDTO {
    @IsMongoId()
    @IsNotEmpty()
    quizId: Types.ObjectId;

    @IsArray()
    @IsString({ each: true })
    answers: string[];
}

export class QuizResultDTO {
    quizId: Types.ObjectId;
    studentId: Types.ObjectId;
    answers: string[];
    score: number;
    totalQuestions: number;
    passed: boolean;
    submittedAt: Date;
}

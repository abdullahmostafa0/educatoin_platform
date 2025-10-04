
import { MongooseModule, Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { UserRole } from "src/common/enums";
import { number } from "zod";
import { IImage } from "../Teacher/teacher.model";

export enum QuestionType {
    multipleChoice = "multipleChoice",
    trueFalse = "trueFalse",
    shortAnswer = "shortAnswer"
}
export interface IQuestion {
    type: QuestionType,
    question: string,
    options?: string[],
    correctAnswer: string | boolean
}

export interface IStudentAnswer {
    studentId: Types.ObjectId,
    answers: string[],
    score: number,
    totalQuestions: number,
    passed: boolean,
    submittedAt: Date
}


@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Quiz {
    
    @Prop({type : Types.ObjectId, ref: "Lesson", required: true})
    lesson : Types.ObjectId

    @Prop({ type: number, default: 70})
    passingGrade: number

    @Prop(raw([{
        type: { type: String, enum: QuestionType, required: true },
        question: { type: String, required: true },
        options: { type: [String] },
        correctAnswer: { type: String, required: true }
    }]))
    questions : IQuestion[]

    @Prop(raw([{
        studentId: { type: Types.ObjectId, ref: "Student", required: true },
        answers: { type: [String], required: true },
        score: { type: Number, required: true },
        totalQuestions: { type: Number, required: true },
        passed: { type: Boolean, required: true },
        submittedAt: { type: Date, required: true }
    }]))
    studentAnswers: IStudentAnswer[]



}
const QuizSchema = SchemaFactory.createForClass(Quiz)

export const QuizModel = MongooseModule.forFeature(
    [{ name: Quiz.name, schema: QuizSchema }])

export type TypeQuiz =Quiz & Document

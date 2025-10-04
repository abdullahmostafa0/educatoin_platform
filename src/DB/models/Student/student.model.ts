
import { MongooseModule, Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { UserRole } from "src/common/enums";
import { number } from "zod";

export interface IQuizResult {
    quizId: Types.ObjectId,
    score: number,
    passed: boolean
}


@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Student {
    @Prop({ type: String, required: true })
    name: string;

    @Prop({ type: String, required: true, unique: true })
    email: string;

    @Prop({ type: String, required: true })
    password: string;

    @Prop({ type: Number, enum: [10, 11, 12], required: true })
    grade: number;

    @Prop({ type: [Types.ObjectId], ref: "Course" })
    enrolledCourses: Types.ObjectId[]

    @Prop(raw([{
        quizId: { type: Types.ObjectId, ref: "Quiz", required: true },
        score: { type: Number, required: true },
        passed: {
            type: Boolean, required: true
        }
    }]))
    quizResults: IQuizResult[]

    @Prop({ type: number, default: 0 })
    progress: number

    @Prop({ type: Boolean, default: false })
    confirmEmail: boolean

    
    @Prop({type: String})
    emailOtp:string

}
const StudentSchema = SchemaFactory.createForClass(Student)

export const StudentModel = MongooseModule.forFeature(
    [{ name: Student.name, schema: StudentSchema }])

export type TypeStudent = Student & Document

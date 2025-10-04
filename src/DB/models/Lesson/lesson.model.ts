
import { MongooseModule, Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { UserRole } from "src/common/enums";
import { number } from "zod";
import { IImage } from "../Teacher/teacher.model";




@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Lesson {
    @Prop({ type: String, required: true })
    title: string

    @Prop({ type: { secure_url: String, public_id: String } })
    videoUrl: IImage

    @Prop({ type: [{ secure_url: String, public_id: String }] })
    files ?: IImage[]

    @Prop({ type: Types.ObjectId, ref: "Course", required: true })
    course: Types.ObjectId

    @Prop({type: Types.ObjectId, ref: "Quiz", required: false})
    quiz?: Types.ObjectId

    @Prop({ type: Number, required: true })
    sequence: number

}
const LessonSchema = SchemaFactory.createForClass(Lesson)

export const LessonModel = MongooseModule.forFeature(
    [{ name: Lesson.name, schema: LessonSchema }])

export type TypeLesson = Lesson & Document

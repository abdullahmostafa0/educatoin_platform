
import { MongooseModule, Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { UserRole } from "src/common/enums";
import { number } from "zod";
import { IImage } from "../Teacher/teacher.model";




@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Course {
    
    @Prop({ type: String, required: true })
    title: string;

    @Prop({ type: String })
    description: string
    
    @Prop({ type: { secure_url: String, public_id: String } })
    image: IImage

    @Prop({ type: Number, enum: [10, 11, 12], required: true })
    grade: number;

    @Prop({type: Types.ObjectId, ref: "Teacher", required: true})
    teacher: Types.ObjectId

    @Prop({ type: [Types.ObjectId], ref: "Lesson" })
    lessons: Types.ObjectId[]

    @Prop({ type: [Types.ObjectId], ref: "Student" })
    students: Types.ObjectId[]

    @Prop({ type: Boolean, default: true })
    isVisible: boolean

    @Prop({ type: String })
    folderId: string

}
const CourseSchema = SchemaFactory.createForClass(Course)

export const CourseModel = MongooseModule.forFeature(
    [{ name: Course.name, schema: CourseSchema }])

export type TypeCourse =Course & Document

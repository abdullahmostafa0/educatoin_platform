
import { MongooseModule, Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { IImage } from "../Teacher/teacher.model";




@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Assignment {
    @Prop({ type: Types.ObjectId, ref: "Student", required: true })
    student: Types.ObjectId

    @Prop({ type: Types.ObjectId, ref: "Lesson", required: true })
    lesson: Types.ObjectId

    @Prop({ type: { secure_url: String, public_id: String }, required: true })
    fileUrl: IImage

    @Prop({ type: String })
    feedback?: string

    @Prop({ type: Number })
    grade?: number

    @Prop({type: Date, default: Date.now()})
    submittedAt?: Date
    

}
const AssignmentSchema = SchemaFactory.createForClass(Assignment)

export const AssignmentModel = MongooseModule.forFeature(
    [{ name: Assignment.name, schema: AssignmentSchema }])

export type TypeAssignment =Assignment & Document

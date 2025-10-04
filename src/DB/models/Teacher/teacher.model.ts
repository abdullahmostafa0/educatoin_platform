
import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { UserRole } from "src/common/enums";

export interface IImage {
    secure_url: string,
    public_id: string
}

export enum PaymentWay {
    paypal= "paypal",
    visa="visa",
    mobileWallet="mobileWallet"
}

@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Teacher {
    @Prop({ type: String, required: true })
    name: string;

    @Prop({ type: String, required: true, unique: true })
    email: string;

    @Prop({ type: String, required: true })
    password: string;

    @Prop({ type: { secure_url: String, public_id: String } })
    picture?: IImage;

    @Prop({ type: String})
    subject: string;

    @Prop({type: String, enum:PaymentWay, default: PaymentWay.visa})
    paymentWay: PaymentWay;

    @Prop({ type: Boolean, default: false })
    confirmEmail: boolean

    @Prop({type: String})
    emailOtp:string

    
}
const TeacherSchema = SchemaFactory.createForClass(Teacher)

export const TeacherModel = MongooseModule.forFeature(
    [{ name: Teacher.name, schema: TeacherSchema }])

export type TypeTeacher = Teacher & Document

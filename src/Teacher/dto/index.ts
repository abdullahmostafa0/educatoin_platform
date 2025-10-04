import { IsEmail, IsNotEmpty, IsString, IsStrongPassword, MinLength } from "class-validator";
import { PaymentWay } from "src/DB/models/Teacher/teacher.model";




export class SignupDTO {


    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @MinLength(3)
    email:string

    @IsStrongPassword()
    @IsNotEmpty()
    password: string

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    name:string

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    subject:string

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    paymentWay: PaymentWay
}


export class ConfirmDTO {
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @MinLength(3)
    email:string

    @IsString()
    @IsNotEmpty()
    otp: string
    
}


export class SigninDTO {
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @MinLength(3)
    email:string

    @IsStrongPassword()
    @IsNotEmpty()
    password: string

}

export class UpdateDTO {
    @IsString()
    @MinLength(3)
    name?:string

    @IsString()
    @MinLength(3)
    subject?:string

    @IsString()
    @MinLength(3)
    paymentWay?: PaymentWay



}
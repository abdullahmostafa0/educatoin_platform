import { IsEmail, IsNotEmpty, IsNumber, IsString, IsStrongPassword, MinLength } from "class-validator"

export class SignupDTO {
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @MinLength(3)
    email: string

    @IsStrongPassword()
    @IsNotEmpty()
    password: string

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    name: string

    @IsNumber()
    @IsNotEmpty()
    grade: number

}


export class ConfirmDTO {
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @MinLength(3)
    email: string

    @IsString()
    @IsNotEmpty()
    otp: string

}


export class SigninDTO {
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @MinLength(3)
    email: string

    @IsStrongPassword()
    @IsNotEmpty()
    password: string

}

export class UpdateDTO {
    @IsNumber()
    @IsNotEmpty()
    grade: number

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    name: string

}

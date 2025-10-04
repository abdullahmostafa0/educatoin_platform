import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards, UsePipes, ValidationPipe } from "@nestjs/common";
import { AuthGuard } from "src/common/Guards/auth.guard";
import { StudentService } from "./student.service";
import { Auth } from "src/common/Decorator/public.decorator";
import { ConfirmDTO, SigninDTO, SignupDTO, UpdateDTO } from "./dto";
import { Request } from "express";
import { Types } from "mongoose";

@UsePipes(ValidationPipe)
@Controller("student")
@UseGuards(AuthGuard)
export class StudentController {
    constructor(
        private readonly studentService : StudentService
    ) { }


    @Post("signup")
    @Auth("public")
    async signup (
        @Body() signupDTO : SignupDTO
    ) {
        const student = await this.studentService.signup(signupDTO)
        return {message: "Done", student}
    }

    @Patch("confirm")
    @Auth("public")
    async confirm (
        @Body() confirmDTO : ConfirmDTO
    ) {
        const student = await this.studentService.confirm(confirmDTO)
        return {message: "Done", student}
    }


    @Get("profile")
    @Auth("student")
    async profile (
        @Req() req : Request
    ) {
        const student = await this.studentService.profile(req)

        return {message: "Done", student}
    }

    @Post("signin")
    @Auth("public")
    async signin (
        @Body() signinDTO : SigninDTO
    ) {
        const token = await this.studentService.signin(signinDTO)

        return {message: "Done", token}
    }


    @Patch("update")
    @Auth("student")
    async update (
        @Body() updateDTO : UpdateDTO,
        @Req() req : Request
    ) {
        const updated = await this.studentService.update(req, updateDTO)

        return {message: "Done", updated}
    }

    @Delete("delete")
    @Auth("student")
    async delete (
        @Req() req : Request
    ) {
        const deleted = await this.studentService.delete(req)
        return {message: "Done", deleted}
    }

    @Post("enroll/:courseId")
    @Auth("student")
    async enroll (
        @Param("courseId") courseId : Types.ObjectId,
        @Req() req : Request
    ) {
        const enrolled = await this.studentService.enroll(req, courseId)
        return {message: "Done", enrolled}
    }
    @Get("enrolledCourses")
    @Auth("student")
    async enrolledCourses (
        @Req() req : Request
    ) {
        const enrolledCourses = await this.studentService.enrolledCourses(req)
        return {message: "Done", enrolledCourses}
    }

}
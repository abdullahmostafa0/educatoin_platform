import { Body, Controller, Delete, Get, Patch, Post, Req, UseGuards, UseInterceptors, UsePipes, ValidationPipe } from "@nestjs/common";
import { AuthGuard } from "src/common/Guards/auth.guard";
import { TeacherService } from "./teacher.service";
import { Auth } from "src/common/Decorator/public.decorator";
import { ConfirmDTO, SigninDTO, SignupDTO, UpdateDTO } from "./dto";
import { Request } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { multerOptions } from "src/common/Utility/multer";
import { CloudInterceptor } from "src/common/Interceptors/cloud.interceptor";


@UsePipes(ValidationPipe)
@Controller("teacher")
@UseGuards(AuthGuard)
export class TeacherController {
    constructor(
        private readonly teacherService : TeacherService
    ) { }

    @Post("signup")
    @Auth("public")
    async signup (
        @Body() signupDTO : SignupDTO
    ) {
        const teacher = await this.teacherService.signup(signupDTO)
        return {message: "Done", teacher}
    }


    @Patch("confirm")
    @Auth("public")
    async confirm (
        @Body() confirmDTO : ConfirmDTO
    ) {
        const teacher = await this.teacherService.confirm(confirmDTO)
        return {message: "Done", teacher}
    }

    @Post("signin")
    @Auth("public")
    async signin (
        @Body() signinDTO : SigninDTO
    ) {
        const token = await this.teacherService.signin(signinDTO)
        return {message: "Done", token}
    }


    @Get("profile")
    @Auth("teacher")
    async getProfile (
        @Req() req : Request
    ) {
        const profile = await this.teacherService.profile(req)
        return {message: "Done", profile}
    }

    @Patch("update")
    @Auth("teacher")
    @UseInterceptors(FileInterceptor('image', multerOptions()), CloudInterceptor)
    async update (
        @Req() req : Request,
        @Body() updateDTO : UpdateDTO
    ) {
        const profile = await this.teacherService.update(req, updateDTO)
        return {message: "Done", profile}
    }


    @Delete("delete")
    @Auth("teacher")
    async delete (
        @Req() req : Request,
    ) {
        const deleted = await this.teacherService.delete(req)
        return {message: "Done", deleted}
    }

    

}
import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards, UseInterceptors, UsePipes, ValidationPipe } from "@nestjs/common";
import { AuthGuard } from "src/common/Guards/auth.guard";
import { Auth } from "src/common/Decorator/public.decorator";
import { CourseService } from "src/Course/course.service";
import { CreateCourseDTO, UpdateCourseDTO } from "./dto/payload.dto";
import { Types } from "mongoose";
import { Request } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { multerOptions } from "src/common/Utility/multer";
import { CloudInterceptor } from "src/common/Interceptors/cloud.interceptor";

@UsePipes(ValidationPipe)
@Controller("course")
@UseGuards(AuthGuard)
export class CourseController {
    constructor(
        private readonly courseService : CourseService
    ) { }

    @Post("create")
    @Auth("teacher")
    @UseInterceptors(FileInterceptor('image', multerOptions()), CloudInterceptor)
    async create(
        @Body() body: CreateCourseDTO,
        @Req() req: Request,
    ) {
        const course = await this.courseService.create(req, body)
        return { message: "Done", course }
    }

    @Patch(":courseId")
    @Auth("teacher")
    async update(
        @Param("courseId") courseId: Types.ObjectId,
        @Body() body: UpdateCourseDTO,
        @Req() req: Request,
    ) {
        const course = await this.courseService.update(req, courseId, body)
        return { message: "Done", course }
    }

    @Delete(":courseId")
    @Auth("teacher")
    async delete(
        @Param("courseId") courseId: Types.ObjectId,
        @Req() req: Request,
    ) {
        const deleted = await this.courseService.delete(req, courseId)
        return { message: "Done", deleted }
    }

    @Get(":courseId")
    @Auth("public")
    async getOne(
        @Param("courseId") courseId: Types.ObjectId,
    ) {
        const course = await this.courseService.getOne(courseId)
        return { message: "Done", course }
    }

    @Get(":teacherId")
    @Auth("public")
    async list(
        @Query("grade") grade: number,
        @Param("teacherId") teacherId: Types.ObjectId,
    ) {
        const courses = await this.courseService.list(grade, teacherId)
        return { message: "Done", courses }
    }
}



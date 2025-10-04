import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UploadedFiles, UseGuards, UseInterceptors, UsePipes, ValidationPipe } from "@nestjs/common";
import { AuthGuard } from "src/common/Guards/auth.guard";
import { LessonService } from "./lesson.service";
import { Auth } from "src/common/Decorator/public.decorator";
import { FileFieldsInterceptor } from "@nestjs/platform-express";
import { multerOptions } from "src/common/Utility/multer";
import { CreateLessonDTO, UpdateLessonDTO } from "./dto";
import { Request } from "express";
import { Types } from "mongoose";

@UsePipes(ValidationPipe)
@Controller("lesson")
@UseGuards(AuthGuard)
export class LessonController {
    constructor(
        private readonly lessonService: LessonService
    ) {}


    @Post("create")
    @Auth("teacher")
    @UseInterceptors(FileFieldsInterceptor([
        { name: 'videoUrl', maxCount: 1 },
        { name: 'files', maxCount: 6 }
    ] ,multerOptions()))
    async create(
        @Req() req: Request,
        @Body() body: CreateLessonDTO,
        @UploadedFiles() file: { videoUrl?: Express.Multer.File[], files?: Express.Multer.File[] }
    ) {
        return this.lessonService.create(body, file, req)
    }


    @Get("byCourse/:courseId")
    @Auth("public")
    async get(@Param("courseId") id: Types.ObjectId) {
        return this.lessonService.getLessons(id)
    }

    @Get(":lessonId")
    @Auth("public")
    async getOne(@Param("lessonId") id: Types.ObjectId) {
        return this.lessonService.getLesson(id)
    }

    @Patch(":lessonId")
    @Auth("teacher")
    async update(
        @Param("lessonId") id: Types.ObjectId, 
        @Body() body: UpdateLessonDTO,
        @Req() req: Request
    ) {
        return this.lessonService.update(req, id, body)
    }

    @Delete(":lessonId")
    @Auth("teacher")
    async delete(@Param("lessonId") id: Types.ObjectId) {
        return this.lessonService.delete(id)
    }
    
}



import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards, UsePipes, ValidationPipe } from "@nestjs/common";
import { AuthGuard } from "src/common/Guards/auth.guard";
import { QuizService } from "./quiz.service";
import { Auth } from "src/common/Decorator/public.decorator";
import { CreateQuizDTO, UpdateQuizDTO, SubmitAnswerDTO } from "./dto";
import { Request } from "express";
import { Types } from "mongoose";

@UsePipes(ValidationPipe)
@Controller("quiz")
@UseGuards(AuthGuard)
export class QuizController {
    constructor(
        private readonly quizService: QuizService
    ) {}

    @Post("create")
    @Auth("teacher")
    async create(
        @Req() req: Request,
        @Body() body: CreateQuizDTO
    ) {
        return this.quizService.create(body, req);
    }

    @Get("byLesson/:lessonId")
    @Auth("public")
    async getQuizByLesson(@Param("lessonId") lessonId: Types.ObjectId) {
        return this.quizService.getQuizByLesson(lessonId);
    }

    @Post("submit")
    @Auth("student")
    async submitAnswers(
        @Req() req: Request,
        @Body() body: SubmitAnswerDTO
    ) {
        return this.quizService.submitAnswers(body, req);
    }

    @Get("result/:quizId")
    @Auth("student")
    async getStudentResult(
        @Req() req: Request,
        @Param("quizId") quizId: Types.ObjectId
    ) {
        return this.quizService.getStudentResult(quizId, req);
    }

    @Patch(":quizId")
    @Auth("teacher")
    async update(
        @Param("quizId") quizId: Types.ObjectId,
        @Body() body: UpdateQuizDTO,
        @Req() req: Request
    ) {
        return this.quizService.update(quizId, body, req);
    }

    @Delete(":quizId")
    @Auth("teacher")
    async delete(
        @Param("quizId") quizId: Types.ObjectId,
        @Req() req: Request
    ) {
        return this.quizService.delete(quizId, req);
    }
}

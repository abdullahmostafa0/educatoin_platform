import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UploadedFile, UseGuards, UseInterceptors, UsePipes, ValidationPipe } from "@nestjs/common";
import { AuthGuard } from "src/common/Guards/auth.guard";
import { AssignmentService } from "./assignment.service";
import { Auth } from "src/common/Decorator/public.decorator";
import { UploadAssignmentDTO, AddFeedbackDTO } from "./dto";
import { Request } from "express";
import { Types } from "mongoose";
import { multerOptions } from "src/common/Utility/multer";
import { FileInterceptor } from "@nestjs/platform-express";

@UsePipes(ValidationPipe)
@Controller("assignment")
@UseGuards(AuthGuard)
export class AssignmentController {
    constructor(
        private readonly assignmentService: AssignmentService
    ) {}

    @Post("upload")
    @Auth("student")
    @UseInterceptors(FileInterceptor('file', multerOptions()))
    async uploadAssignment(
        @Req() req: Request,
        @Body() body: UploadAssignmentDTO,
        @UploadedFile() file: Express.Multer.File
    ) {
        return this.assignmentService.uploadAssignment(body, req, file);
    }

    @Get("my-assignments")
    @Auth("student")
    async getStudentAssignments(@Req() req: Request) {
        return this.assignmentService.getStudentAssignments(req);
    }

    @Get(":assignmentId")
    @Auth("public")
    async getAssignment(
        @Param("assignmentId") assignmentId: Types.ObjectId,
        @Req() req: Request
    ) {
        return this.assignmentService.getAssignment(assignmentId, req);
    }

    @Patch(":assignmentId/feedback")
    @Auth("teacher")
    async addFeedback(
        @Param("assignmentId") assignmentId: Types.ObjectId,
        @Body() body: AddFeedbackDTO,
        @Req() req: Request
    ) {
        return this.assignmentService.addFeedback(assignmentId, body, req);
    }

    @Delete(":assignmentId")
    @Auth("public")
    async deleteAssignment(
        @Param("assignmentId") assignmentId: Types.ObjectId,
        @Req() req: Request
    ) {
        return this.assignmentService.deleteAssignment(assignmentId, req);
    }

}

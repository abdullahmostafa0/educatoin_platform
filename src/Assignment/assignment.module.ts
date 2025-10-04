import { Global, Module } from "@nestjs/common";
import { AssignmentController } from "./assignment.controller";
import { AssignmentService } from "./assignment.service";
import { AssignmentModel } from "src/DB/models/Assignment/assignment.model";
import { AssignmentRepository } from "src/DB/models/Assignment/assignment.repository";
import { LessonRepository } from "src/DB/models/Lesson/lesson.repository";
import { CourseRepository } from "src/DB/models/Course/course.repository";
import { LessonModel } from "src/DB/models/Lesson/lesson.model";
import { CourseModel } from "src/DB/models/Course/course.model";
import { CloudService } from "src/common/service/cloud.service";
import { TokenService } from "src/common/service/token.service";
import { JwtService } from "@nestjs/jwt";
import { StudentRepository } from "src/DB/models/Student/student.repository";
import { TeacherRepository } from "src/DB/models/Teacher/teacher.repository";
import { StudentModel } from "src/DB/models/Student/student.model";
import { TeacherModel } from "src/DB/models/Teacher/teacher.model";

@Global()
@Module({
    imports: [AssignmentModel, LessonModel, CourseModel, StudentModel, TeacherModel],
    controllers: [AssignmentController],
    providers: [
        AssignmentService,
        AssignmentRepository,
        LessonRepository,
        CourseRepository,
        CloudService,
        TokenService,
        JwtService,
        StudentRepository,
        TeacherRepository,
    ],
    exports: [AssignmentService, AssignmentRepository]
})
export class AssignmentModule {}

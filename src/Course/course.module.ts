import { Global, Module } from "@nestjs/common";
import { CourseController } from "./course.controller";
import { CourseService } from "src/Course/course.service";
import { CourseModel } from "src/DB/models/Course/course.model";
import { CourseRepository } from "src/DB/models/Course/course.repository";
import { CloudService } from "src/common/service/cloud.service";
import { TokenService } from "src/common/service/token.service";
import { JwtService } from "@nestjs/jwt";
import { StudentRepository } from "src/DB/models/Student/student.repository";
import { TeacherRepository } from "src/DB/models/Teacher/teacher.repository";
import { StudentModel } from "src/DB/models/Student/student.model";
import { TeacherModel } from "src/DB/models/Teacher/teacher.model";
import { LessonModel } from "src/DB/models/Lesson/lesson.model";
import { QuizModel } from "src/DB/models/Quiz/quiz.model";

@Global()
@Module({
    imports:[CourseModel, StudentModel, TeacherModel, LessonModel, QuizModel],
    controllers:[CourseController],
    providers:[CourseService, CourseRepository, CloudService, TokenService, JwtService,
        StudentRepository, TeacherRepository,
    ],
    exports:[]
})
export class CourseModule {}



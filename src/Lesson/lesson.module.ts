import { Global, Module } from "@nestjs/common";
import { LessonController } from "./lesson.controller";
import { LessonService } from "./lesson.service";
import { LessonModel } from "src/DB/models/Lesson/lesson.model";
import { LessonRepository } from "src/DB/models/Lesson/lesson.repository";
import { CloudService } from "src/common/service/cloud.service";
import { CourseRepository } from "src/DB/models/Course/course.repository";
import { CourseModel } from "src/DB/models/Course/course.model";
import { TokenService } from "src/common/service/token.service";
import { JwtService } from "@nestjs/jwt";
import { TeacherRepository } from "src/DB/models/Teacher/teacher.repository";
import { StudentRepository } from "src/DB/models/Student/student.repository";
import { TeacherModel } from "src/DB/models/Teacher/teacher.model";
import { StudentModel } from "src/DB/models/Student/student.model";
import { QuizRepository } from "src/DB/models/Quiz/quiz.repository";
import { QuizModel } from "src/DB/models/Quiz/quiz.model";

@Global()
@Module({
    imports:[LessonModel, CourseModel, TeacherModel, StudentModel, QuizModel],
    controllers:[LessonController],
    providers:[LessonService, LessonRepository,
        CloudService,
        CourseRepository,
        TokenService,
        JwtService,
        TeacherRepository,
        StudentRepository,
        QuizRepository

    ],
    exports:[]
})
export class LessonModule {}



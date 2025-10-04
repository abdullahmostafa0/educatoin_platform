import { Global, Module } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { CloudService } from "src/common/service/cloud.service";
import { TokenService } from "src/common/service/token.service";
import { StudentModel } from "src/DB/models/Student/student.model";
import { StudentRepository } from "src/DB/models/Student/student.repository";
import { TeacherModel } from "src/DB/models/Teacher/teacher.model";
import { TeacherRepository } from "src/DB/models/Teacher/teacher.repository";
import { TeacherService } from "src/Teacher/teacher.service";
import { StudentController } from "./student.controller";
import { StudentService } from "./student.service";
import { CourseRepository } from "src/DB/models/Course/course.repository";
import { CourseModel } from "src/DB/models/Course/course.model";

@Global()
@Module({
    imports:[TeacherModel, StudentModel, CourseModel],
    controllers:[StudentController],
    providers:[
        StudentService, 
        TeacherRepository, 
        TokenService, 
        JwtService, 
        StudentRepository,
        CloudService,
        CourseRepository],
    exports:[]
})
export class StudentModule {}
import { Global, Module } from "@nestjs/common";
import { TeacherController } from "./teacher.controller";
import { TeacherModel } from "src/DB/models/Teacher/teacher.model";
import { TeacherService } from "./teacher.service";
import { TeacherRepository } from "src/DB/models/Teacher/teacher.repository";
import { TokenService } from "src/common/service/token.service";
import { JwtService } from "@nestjs/jwt";
import { StudentRepository } from "src/DB/models/Student/student.repository";
import { StudentModel } from "src/DB/models/Student/student.model";
import { CloudService } from "src/common/service/cloud.service";

@Global()
@Module({
    imports:[TeacherModel, StudentModel],
    controllers:[TeacherController],
    providers:[
        TeacherService, 
        TeacherRepository, 
        TokenService, 
        JwtService, 
        StudentRepository,
        CloudService],
    exports:[]
})
export class TeacherModule {}
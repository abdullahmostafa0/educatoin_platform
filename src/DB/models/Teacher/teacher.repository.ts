
import { DBService } from "src/DB/db.service";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Teacher, TypeTeacher } from "./teacher.model";

export class TeacherRepository extends DBService<TypeTeacher> {

    constructor(@InjectModel(Teacher.name) private readonly  teacherModel: Model<TypeTeacher> ){
        super(teacherModel);
    }

    async findByEmail(email: string): Promise<TypeTeacher | null> {
        return this.findOne({email});
    }
    
}
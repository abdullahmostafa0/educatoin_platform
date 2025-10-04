
import { DBService } from "src/DB/db.service";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Student, TypeStudent } from "./student.model";

export class StudentRepository extends DBService<TypeStudent> {

    constructor(@InjectModel(Student.name) private readonly  studentModel: Model<TypeStudent> ){
        super(studentModel);
    }

    async findByEmail(email: string): Promise<TypeStudent | null> {
        return this.findOne({email});
    }
    
}
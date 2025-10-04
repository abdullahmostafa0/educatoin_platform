
import { DBService } from "src/DB/db.service";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Course, TypeCourse } from "./course.model";

export class CourseRepository extends DBService<TypeCourse> {

    constructor(@InjectModel(Course.name) private readonly  courseModel: Model<TypeCourse> ){
        super(courseModel);
    }
    
}
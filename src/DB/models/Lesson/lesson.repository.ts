
import { DBService } from "src/DB/db.service";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import {Lesson, TypeLesson } from "./lesson.model";

export class LessonRepository extends DBService<TypeLesson> {

    constructor(@InjectModel(Lesson.name) private readonly  lessonModel: Model<TypeLesson> ){
        super(lessonModel);
    }
    
}
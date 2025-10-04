
import { DBService } from "src/DB/db.service";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Quiz, TypeQuiz } from "./quiz.model";

export class QuizRepository extends DBService<TypeQuiz> {

    constructor(@InjectModel(Quiz.name) private readonly  quizModel: Model<TypeQuiz> ){
        super(quizModel);
    }
    
}
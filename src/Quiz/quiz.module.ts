import { Module } from '@nestjs/common';
import { QuizController } from './quiz.controller';
import { QuizService } from './quiz.service';
import { QuizModel } from 'src/DB/models/Quiz/quiz.model';
import { LessonModel } from 'src/DB/models/Lesson/lesson.model';
import { CourseModel } from 'src/DB/models/Course/course.model';
import { QuizRepository } from 'src/DB/models/Quiz/quiz.repository';
import { LessonRepository } from 'src/DB/models/Lesson/lesson.repository';
import { CourseRepository } from 'src/DB/models/Course/course.repository';
import { TokenService } from 'src/common/service/token.service';
import { JwtService } from '@nestjs/jwt';
import { StudentRepository } from 'src/DB/models/Student/student.repository';
import { TeacherRepository } from 'src/DB/models/Teacher/teacher.repository';
import { StudentModel } from 'src/DB/models/Student/student.model';
import { TeacherModel } from 'src/DB/models/Teacher/teacher.model';

@Module({
    imports: [QuizModel, LessonModel, CourseModel, StudentModel, TeacherModel],
    controllers: [QuizController],
    providers: [
        QuizService,
        QuizRepository,
        LessonRepository,
        CourseRepository,
        TokenService,
        JwtService,
        StudentRepository,
        TeacherRepository,
    ],
    exports: [QuizService]
})
export class QuizModule { }

/*  */

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CacheModule } from '@nestjs/cache-manager';
import { createKeyv } from '@keyv/redis';
import { AppController } from './app.controller';
import { CourseModule } from './Course/course.module';
import { TeacherModule } from './Teacher/teacher.module';
import { StudentModule } from './Student/student.module';
import { LessonModule } from './Lesson/lesson.module';
import { QuizModule } from './Quiz/quiz.module';
import { AssignmentModule } from './Assignment/assignment.module';
console.log(process.env.DB_URL)
@Module({
  controllers :[AppController],
  imports: [
    MongooseModule.forRoot(process.env.DB_URL as string),
    CacheModule.registerAsync({
      useFactory: async () => {
        return {
          store: createKeyv('redis://localhost:6379')
        }
      },
      isGlobal : true
    }),
    TeacherModule,
    CourseModule,
    StudentModule,
    LessonModule,
    QuizModule,
    AssignmentModule
    
  ],
  providers: [],
})
export class AppModule {}

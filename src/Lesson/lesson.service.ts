import { ForbiddenException, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { CloudService } from "src/common/service/cloud.service";
import { LessonRepository } from "src/DB/models/Lesson/lesson.repository";
import { CreateLessonDTO, UpdateLessonDTO } from "./dto";
import { IImage } from "src/DB/models/Teacher/teacher.model";
import { CourseRepository } from "src/DB/models/Course/course.repository";
import { Request } from "express";
import { Types } from "mongoose";
import { QuizRepository } from "src/DB/models/Quiz/quiz.repository";

@Injectable()
export class LessonService {
    constructor(
        private readonly lessonRepository: LessonRepository,
        private readonly cloudService: CloudService,
        private readonly courseRepository: CourseRepository,
        private readonly quizRepository: QuizRepository
    ) { }

    async create(
        body: CreateLessonDTO,
        files: { videoUrl?: Express.Multer.File[], files?: Express.Multer.File[] },
        req: Request,) {

        const { title, course, sequence, quiz } = body
        const courseExists = await this.courseRepository.findOne({ _id: course })
        if (!courseExists) throw new NotFoundException("Course not found")

        if (courseExists.teacher.toString() !== req['user']._id.toString()) throw new ForbiddenException("You are not authorized to create a lesson for this course")

        let videoUrl: IImage = {
            secure_url: "",
            public_id: ""
        }
        let filesUploaded: IImage[] = []
        const videoUrlFile = files.videoUrl?.[0]
        if (videoUrlFile) {
            videoUrl = await this.cloudService.uploadFile({
                path: videoUrlFile.path,
                public_id: videoUrlFile.originalname,
                folder: "lessons"
            })
        }
        if (files.files?.length) {
            for (const file of files.files) {
                const uploaded = await this.cloudService.uploadFile({
                    path: file.path,
                    public_id: file.originalname,
                    folder: "lessons"
                })
                filesUploaded.push(uploaded)
            }
        }

        const lesson = await this.lessonRepository.create({
            title,
            course,
            sequence,
            quiz,
            videoUrl,
            files: filesUploaded

        })
        return lesson
    }

    async getLessons(courseId: Types.ObjectId) {
        try {
            const course = await this.courseRepository.findOne({ _id: courseId })
            if (!course) throw new NotFoundException("Course not found")

            if (!course.isVisible) throw new ForbiddenException("Course is not visible")

            const lessons = await this.lessonRepository.findAll({ filter: { course: courseId }, population: [{ path: 'quiz' }] })
            return lessons
        } catch (error) {
            throw new InternalServerErrorException(error)
        }

    }

    async getLesson(lessonId: Types.ObjectId) {
        try {
            const lesson = await this.lessonRepository.findOne(
                { _id: lessonId }
                ,
                {},
                {},
                [{ path: 'quiz' }]
            )
            if (!lesson) throw new NotFoundException("Lesson not found")
            return lesson
        } catch (error) {
            throw new InternalServerErrorException(error)
        }
    }

    async update(req: Request, lessonId: Types.ObjectId, body: UpdateLessonDTO) {
        try {
            const lesson = await this.lessonRepository.findOne({ _id: lessonId })

            if (!lesson) throw new NotFoundException("Lesson not found")

            const course = await this.courseRepository.findOne({ _id: lesson.course })
            if (!course) throw new NotFoundException("Course not found")
            if (String(course.teacher) !== String(req['user']._id)) throw new ForbiddenException("You are not authorized to update this lesson")
            const quiz = await this.quizRepository.findOne({ _id: body.quiz })
            if (quiz && String(quiz.lesson) !== String(lessonId)) throw new ForbiddenException("You are not authorized to update this lesson")
            
            const updated = await this.lessonRepository.updateOne({ _id: lessonId },
                {
                    ...body,
                })
            return updated
        } catch (error) {
            throw new InternalServerErrorException(error)
        }
    }

    async delete(lessonId: Types.ObjectId) {
        try {
            const lesson = await this.lessonRepository.findOne({ _id: lessonId })

            if (!lesson) throw new NotFoundException("Lesson not found")
            const quiz = await this.quizRepository.deleteOne({ _id: lesson.quiz })
            const course = await this.courseRepository.updateOne(
                { _id: lesson.course }, { $pull: { lessons: lessonId } })

            if (lesson.videoUrl.public_id) {
                await this.cloudService.deleteFile(lesson.videoUrl.public_id)
            }
            if (lesson.files) {
                for (const file of lesson.files) {
                    await this.cloudService.deleteFile(file.public_id)
                }
            }
            return this.lessonRepository.deleteOne({ _id: lessonId })
        } catch (error) {
            throw new InternalServerErrorException(error)
        }

    }
}



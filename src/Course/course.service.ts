import { Injectable, NotFoundException, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import { Types } from "mongoose";
import { CourseRepository } from "src/DB/models/Course/course.repository";
import { CreateCourseDTO, UpdateCourseDTO } from "./dto/payload.dto";

@Injectable()
export class CourseService {
    constructor(
        private readonly courseRepository: CourseRepository,
    ) { }

    async create(req: Request, body: CreateCourseDTO) {
        try {
            const teacherId = req['user']._id
            const image = req.body?.image
            const lessonsAsObjectIds = body.lessons?.map((l) => new Types.ObjectId(l))
            const course = await this.courseRepository.create({
                title: body.title,
                description: body.description,
                lessons: lessonsAsObjectIds,
                teacher: teacherId,
                image: {
                    secure_url: image.secure_url,
                    public_id: image.public_id,
                },
                grade: body.grade,
                folderId: image.folderId,
            })
            return course
        } catch (error) {
            throw new InternalServerErrorException(error)
        }

    }

    async update(req: Request, courseId: Types.ObjectId, body: UpdateCourseDTO) {
        const teacherId = req['user']._id
        const course = await this.courseRepository.findOne({ _id: courseId })
        if (!course) throw new NotFoundException('course not found')
        if (String(course.teacher) !== String(teacherId)) throw new ForbiddenException('not allowed')

        const updated = await this.courseRepository.updateOne({ _id: courseId },
            body)
        return updated
    }

    async delete(req: Request, courseId: Types.ObjectId) {
        try {
            const teacherId = req['user']._id
            const course = await this.courseRepository.findOne({ _id: courseId })
            if (!course) throw new NotFoundException('course not found')
            if (String(course.teacher) !== String(teacherId)) throw new ForbiddenException('not allowed')

            const deleted = await this.courseRepository.deleteOne({ _id: courseId })
            return deleted
        } catch (error) {
            throw new InternalServerErrorException(error)
        }

    }

    async getOne(courseId: Types.ObjectId) {
        try {
            const course = await this.courseRepository.findOne(
                { _id: courseId },
                {},
                {},
                [
                    { path: 'teacher', },
                    { path: 'lessons', },
                    { path: 'students', },
                ]
            )
            if (!course) throw new NotFoundException('course not found')
            return course
        } catch (error) {
            throw new InternalServerErrorException(error)
        }

    }

    async list(grade: number, teacherId: Types.ObjectId) {
        try {
            const courses = await this.courseRepository.findAll({ filter: { grade, teacher: teacherId } })
            return courses
        } catch (error) {
            throw new InternalServerErrorException(error)
        }

    }
}



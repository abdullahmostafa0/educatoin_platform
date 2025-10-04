import { Injectable, NotFoundException, ForbiddenException, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { AssignmentRepository } from "src/DB/models/Assignment/assignment.repository";
import { LessonRepository } from "src/DB/models/Lesson/lesson.repository";
import { CourseRepository } from "src/DB/models/Course/course.repository";
import { UploadAssignmentDTO, AddFeedbackDTO } from "./dto";
import { Request } from "express";
import { Types } from "mongoose";
import { CloudService } from "src/common/service/cloud.service";

@Injectable()
export class AssignmentService {
    constructor(
        private readonly assignmentRepository: AssignmentRepository,
        private readonly lessonRepository: LessonRepository,
        private readonly courseRepository: CourseRepository,
        private readonly cloudService: CloudService
    ) { }

    async uploadAssignment(body: UploadAssignmentDTO, req: Request, file: Express.Multer.File) {
        try {
            const { lesson } = body;
            const studentId = req['user']._id;

            // Validate file upload
            if (!file) {
                throw new BadRequestException("No file uploaded");
            }

            // Check if lesson exists
            const lessonExists = await this.lessonRepository.findOne({ _id: lesson });
            if (!lessonExists) {
                throw new NotFoundException("Lesson not found");
            }

            // Check if student is enrolled in the course
            const course = await this.courseRepository.findOne({ _id: lessonExists.course });
            if (!course) {
                throw new NotFoundException("Course not found");
            }

            if (!course.students.includes(studentId)) {
                throw new ForbiddenException("You are not enrolled in this course");
            }

            // Check if assignment already exists for this student and lesson
            const existingAssignment = await this.assignmentRepository.findOne({
                student: studentId,
                lesson: lesson
            });

            if (existingAssignment) {
                throw new BadRequestException("Assignment already submitted for this lesson");
            }

            // Upload file to cloud storage
            const { secure_url, public_id } = await this.cloudService.uploadFile({
                path: file.path,
                public_id: file.originalname,
                folder: "assignments"
            });

            const assignment = await this.assignmentRepository.create({
                student: studentId,
                lesson: lesson,
                fileUrl: {
                    secure_url: secure_url,
                    public_id: public_id
                },
                submittedAt: new Date()
            });

            return assignment;
        } catch (error) {

            throw new InternalServerErrorException(error);
        }
    }

    async getStudentAssignments(req: Request) {
        try {
            const studentId = req['user']._id;
            const assignments = await this.assignmentRepository.findByStudent(studentId);
            return assignments;
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    async getAssignment(assignmentId: Types.ObjectId, req: Request) {
        try {
            const assignment = await this.assignmentRepository.findById(assignmentId);
            if (!assignment) {
                throw new NotFoundException("Assignment not found");
            }
            return assignment;
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    async addFeedback(assignmentId: Types.ObjectId, body: AddFeedbackDTO, req: Request) {
        try {
            const { feedback, grade } = body;
            const teacherId = req['user']._id;

            // Check if assignment exists
            const assignment = await this.assignmentRepository.findById(assignmentId);
            if (!assignment) {
                throw new NotFoundException("Assignment not found");
            }

            // Check if teacher is authorized to add feedback
            const lesson = await this.lessonRepository.findOne({ _id: assignment.lesson });
            if (!lesson) {
                throw new NotFoundException("Lesson not found");
            }

            const course = await this.courseRepository.findOne({ _id: lesson.course });
            if (!course || course.teacher.toString() !== teacherId.toString()) {
                throw new ForbiddenException("You are not authorized to add feedback to this assignment");
            }

            const updateData: any = {};
            if (feedback !== undefined) updateData.feedback = feedback;
            if (grade !== undefined) updateData.grade = grade;

            const updatedAssignment = await this.assignmentRepository.updateById(assignmentId, updateData);
            return updatedAssignment;
        } catch (error) {
            throw error;
        }
    }

    async deleteAssignment(assignmentId: Types.ObjectId, req: Request) {
        try {
            const assignment = await this.assignmentRepository.findById(assignmentId);
            if (!assignment) {
                throw new NotFoundException("Assignment not found");
            }

            const lesson = await this.lessonRepository.findOne({ _id: assignment.lesson });
            if (!lesson) {
                throw new NotFoundException("Lesson not found");
            }

            // Check if user is authorized to delete this assignment
            const course = await this.courseRepository.findOne({ _id: lesson.course });
            if (!course) {
                throw new NotFoundException("Course not found");
            }
            


            await this.assignmentRepository.deleteById(assignmentId);
            return { message: "Assignment deleted successfully" };
        } catch (error) {
            throw error;
        }
    }


}

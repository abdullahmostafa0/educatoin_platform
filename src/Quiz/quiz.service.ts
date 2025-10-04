import { ForbiddenException, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { QuizRepository } from "src/DB/models/Quiz/quiz.repository";
import { LessonRepository } from "src/DB/models/Lesson/lesson.repository";
import { CourseRepository } from "src/DB/models/Course/course.repository";
import { CreateQuizDTO, UpdateQuizDTO, SubmitAnswerDTO, QuizResultDTO } from "./dto";
import { Request } from "express";
import { Types } from "mongoose";

@Injectable()
export class QuizService {
    constructor(
        private readonly quizRepository: QuizRepository,
        private readonly lessonRepository: LessonRepository,
        private readonly courseRepository: CourseRepository
    ) {}

    async create(body: CreateQuizDTO, req: Request) {
        try {
            const { lesson, passingGrade = 70, questions } = body;

            // Check if lesson exists
            const lessonExists = await this.lessonRepository.findOne({ _id: lesson });
            if (!lessonExists) {
                throw new NotFoundException("Lesson not found");
            }

            // Check if user is authorized to create quiz for this lesson
            const course = await this.courseRepository.findOne({ _id: lessonExists.course });
            if (!course) {
                throw new NotFoundException("Course not found");
            }

            if (course.teacher.toString() !== req['user']._id.toString()) {
                throw new ForbiddenException("You are not authorized to create a quiz for this lesson");
            }

            // Check if quiz already exists for this lesson
            const existingQuiz = await this.quizRepository.findOne({ lesson });
            if (existingQuiz) {
                throw new ForbiddenException("Quiz already exists for this lesson");
            }

            const quiz = await this.quizRepository.create({
                lesson,
                passingGrade,
                questions,
                studentAnswers: []
            });

            return quiz;
        } catch (error) {
            if (error instanceof NotFoundException || error instanceof ForbiddenException) {
                throw error;
            }
            throw new InternalServerErrorException(error);
        }
    }

    async getQuizByLesson(lessonId: Types.ObjectId) {
        try {
            const lesson = await this.lessonRepository.findOne({ _id: lessonId });
            if (!lesson) {
                throw new NotFoundException("Lesson not found");
            }

            const quiz = await this.quizRepository.findOne({ lesson: lessonId });
            if (!quiz) {
                throw new NotFoundException("Quiz not found for this lesson");
            }

            return quiz;
        } catch (error) {
            if (error instanceof NotFoundException) {
                throw error;
            }
            throw new InternalServerErrorException(error);
        }
    }

    async submitAnswers(body: SubmitAnswerDTO, req: Request) {
        try {
            const { quizId, answers } = body;
            const studentId = req['user']._id;

            // Check if quiz exists
            const quiz = await this.quizRepository.findOne({ _id: quizId });
            if (!quiz) {
                throw new NotFoundException("Quiz not found");
            }

            // Check if student has already submitted answers
            const existingSubmission = quiz.studentAnswers.find(
                submission => submission.studentId.toString() === studentId.toString()
            );

            if (existingSubmission) {
                throw new ForbiddenException("You have already submitted answers for this quiz");
            }

            // Calculate score
            let correctAnswers = 0;
            const totalQuestions = quiz.questions.length;

            for (let i = 0; i < totalQuestions; i++) {
                const question = quiz.questions[i];
                const studentAnswer = answers[i];

                if (question.type === 'trueFalse') {
                    if (studentAnswer.toLowerCase() === question.correctAnswer.toString().toLowerCase()) {
                        correctAnswers++;
                    }
                } else {
                    if (studentAnswer === question.correctAnswer) {
                        correctAnswers++;
                    }
                }
            }

            const score = Math.round((correctAnswers / totalQuestions) * 100);
            const passed = score >= quiz.passingGrade;

            // Create student answer record
            const studentAnswer = {
                studentId: new Types.ObjectId(studentId),
                answers,
                score,
                totalQuestions,
                passed,
                submittedAt: new Date()
            };

            // Update quiz with student answer
            const updatedQuiz = await this.quizRepository.updateOne(
                { _id: quizId },
                { $push: { studentAnswers: studentAnswer } }
            );

            return {
                quizId,
                studentId,
                score,
                totalQuestions,
                passed,
                submittedAt: studentAnswer.submittedAt
            };
        } catch (error) {
            if (error instanceof NotFoundException || error instanceof ForbiddenException) {
                throw error;
            }
            throw new InternalServerErrorException(error);
        }
    }

    async getStudentResult(quizId: Types.ObjectId, req: Request) {
        try {
            const studentId = req['user']._id;

            const quiz = await this.quizRepository.findOne({ _id: quizId });
            if (!quiz) {
                throw new NotFoundException("Quiz not found");
            }

            const studentResult = quiz.studentAnswers.find(
                submission => submission.studentId.toString() === studentId.toString()
            );

            if (!studentResult) {
                throw new NotFoundException("No submission found for this quiz");
            }

            return studentResult;
        } catch (error) {
            if (error instanceof NotFoundException) {
                throw error;
            }
            throw new InternalServerErrorException(error);
        }
    }

    async update(quizId: Types.ObjectId, body: UpdateQuizDTO, req: Request) {
        try {
            const quiz = await this.quizRepository.findOne({ _id: quizId });
            if (!quiz) {
                throw new NotFoundException("Quiz not found");
            }

            // Check authorization
            const lesson = await this.lessonRepository.findOne({ _id: quiz.lesson });
            if (!lesson) {
                throw new NotFoundException("Lesson not found");
            }

            const course = await this.courseRepository.findOne({ _id: lesson.course });
            if (!course) {
                throw new NotFoundException("Course not found");
            }

            if (course.teacher.toString() !== req['user']._id.toString()) {
                throw new ForbiddenException("You are not authorized to update this quiz");
            }

            const updatedQuiz = await this.quizRepository.updateOne(
                { _id: quizId },
                { ...body }
            );

            return updatedQuiz;
        } catch (error) {
            if (error instanceof NotFoundException || error instanceof ForbiddenException) {
                throw error;
            }
            throw new InternalServerErrorException(error);
        }
    }

    async delete(quizId: Types.ObjectId, req: Request) {
        try {
            const quiz = await this.quizRepository.findOne({ _id: quizId });
            if (!quiz) {
                throw new NotFoundException("Quiz not found");
            }

            // Check authorization
            const lesson = await this.lessonRepository.findOne({ _id: quiz.lesson });
            if (!lesson) {
                throw new NotFoundException("Lesson not found");
            }

            const course = await this.courseRepository.findOne({ _id: lesson.course });
            if (!course) {
                throw new NotFoundException("Course not found");
            }

            if (course.teacher.toString() !== req['user']._id.toString()) {
                throw new ForbiddenException("You are not authorized to delete this quiz");
            }

            // Remove quiz reference from lesson
            await this.lessonRepository.updateOne(
                { _id: lesson._id },
                { $unset: { quiz: 1 } }
            );

            return await this.quizRepository.deleteOne({ _id: quizId });
        } catch (error) {
            if (error instanceof NotFoundException || error instanceof ForbiddenException) {
                throw error;
            }
            throw new InternalServerErrorException(error);
        }
    }
}

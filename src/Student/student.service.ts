import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { ConfirmDTO, SigninDTO, SignupDTO, UpdateDTO } from "./dto";
import { StudentRepository } from "src/DB/models/Student/student.repository";
import { compare, hash } from "src/common/security/password.security";
import { emailEvent } from "src/common/Utility/email.event";
import { Request } from "express";
import { TokenService } from "src/common/service/token.service";
import { Types } from "mongoose";
import { CourseRepository } from "src/DB/models/Course/course.repository";



@Injectable()
export class StudentService {
    constructor(
        private readonly studentRepository: StudentRepository,
        private readonly tokenService: TokenService,
        private readonly courseRepository: CourseRepository,
    ) { }


    async signup(body: SignupDTO) {
        const { email, name, password, grade } = body
        const student = await this.studentRepository.findByEmail(email)
        if (student) {
            throw new Error("Email already exists")
        }
        const code = Math.floor(1000 + Math.random() * 900000);
        const newStudent = await this.studentRepository.create({
            email, password: hash(password), name,
            grade,
            emailOtp: hash(code.toString())
        })

        emailEvent.emit("sendEmail", { email, code })

        return newStudent

    }

    async confirm(body: ConfirmDTO) {

        const { email, otp } = body
        const student = await this.studentRepository.findByEmail(email)
        if (!student) {
            throw new NotFoundException("Email not found")
        }

        if (!compare(otp, student.emailOtp)) {
            throw new BadRequestException("Invalid OTP")
        }
        const newTeacher = await this.studentRepository.updateOne(
            { _id: student._id },
            { confirmEmail: true, emailOtp: "" })

        return newTeacher
    }


    async profile(req: Request) {

        const student = await this.studentRepository.findOne({ _id: req["user"]._id }, "-password -emailOtp -__v -createdAt -updatedAt")
        if (!student) { 
            throw new NotFoundException("Student not found")
        }
        return student
    }


    async signin(signinDTO: SigninDTO) {

        const { email, password } = signinDTO

        const student = await this.studentRepository.findByEmail(email)
        if (!student) {
            throw new NotFoundException("Email not found")
        }
        if (!compare(password, student.password)) {
            throw new BadRequestException("Invalid password")
        }

        const accessToken = this.tokenService.sign(
            { id: student._id, },
            {
                secret: process.env.USER_ACCESS_TOKEN,
                expiresIn: "7d"
            }
        )

        const refreshToken = this.tokenService.sign(
            { id: student._id, },
            {
                secret: process.env.USER_REFRESH_TOKEN,
                expiresIn: "1y"
            }
        )
        return { accessToken, refreshToken}
    }

    async update(req: Request, body: UpdateDTO) {

        const studentId = req['user']._id
        const {name , grade} = body
        const student = await this.studentRepository.updateOne(
            { _id: studentId },
            { name, grade },
        )
        return student
    }
    async delete(req: Request) {
        
        const studentUpdated = await this.studentRepository.deleteOne({ _id: req['user']._id })
        return studentUpdated
    }

    async enroll(req: Request, courseId: Types.ObjectId) {
        const course = await this.courseRepository.findOne({_id:courseId })
        if(!course) {
            throw new NotFoundException("course not found")
        }
        
        const studentUpdated = await this.studentRepository.updateOne(
            { _id: req['user']._id }, 
            { $push: { enrolledCourses: courseId } })

        await this.courseRepository.updateOne(
            { _id: courseId },
            { $push: { students: req['user']._id } })

        return studentUpdated
    }

    async enrolledCourses(req: Request) {
        const studentId = req['user']._id
        const student = await this.studentRepository.findOne(
            { _id: studentId }, { enrolledCourses: 1 },
            {
                populate: {
                    path: "enrolledCourses"
                }
            })
        return student?.enrolledCourses
    }

}
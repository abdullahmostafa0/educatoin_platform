import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { TeacherRepository } from "src/DB/models/Teacher/teacher.repository";
import { ConfirmDTO, SigninDTO, SignupDTO, UpdateDTO } from "./dto";
import { compare, hash } from "src/common/security/password.security";
import { emailEvent } from "src/common/Utility/email.event";
import { TokenService } from "src/common/service/token.service";
import { Request } from "express";
import { CloudService } from "src/common/service/cloud.service";


@Injectable()
export class TeacherService {
    constructor(
        private readonly teacherRepository: TeacherRepository,
        private readonly tokenService: TokenService,
        private readonly cloudService : CloudService

    ) { }


    async signup(body: SignupDTO) {

        const { email, password, subject, paymentWay, name } = body
        const teacher = await this.teacherRepository.findByEmail(email)
        if (teacher) {
            throw new ConflictException("Email already exists")
        }
        const code = Math.floor(1000 + Math.random() * 900000);
        const newTeacher = await this.teacherRepository.create({
            email, password: hash(password), subject, paymentWay, name,
            emailOtp: hash(code.toString())
        })
        emailEvent.emit("sendEmail", { email, code })

        return newTeacher
    }


    async confirm(body: ConfirmDTO) {

        const { email, otp } = body
        const teacher = await this.teacherRepository.findByEmail(email)
        if (!teacher) {
            throw new NotFoundException("Email not found")
        }

        if (!compare(otp, teacher.emailOtp)) {
            throw new BadRequestException("Invalid OTP")
        }
        const newTeacher = await this.teacherRepository.updateOne(
            { _id: teacher._id },
            { confirmEmail: true, emailOtp: "" })

        return newTeacher
    }



    async signin(body: SigninDTO) {

        const { email, password } = body

        const teacher = await this.teacherRepository.findByEmail(email)
        if (!teacher) {
            throw new NotFoundException("Email not found")
        }
        if (!compare(password, teacher.password)) {
            throw new BadRequestException("Invalid password")
        }

        const accessToken = this.tokenService.sign(
            { id: teacher._id, },
            {
                secret: process.env.USER_ACCESS_TOKEN,
                expiresIn: "7d"
            }
        )

        const refreshToken = this.tokenService.sign(
            { id: teacher._id, },
            {
                secret: process.env.USER_REFRESH_TOKEN,
                expiresIn: "1y"
            }
        )
        return { accessToken, refreshToken }
    }


    async profile(req: Request) {
        const teacherId = req['user']._id
        const teacher = await this.teacherRepository.findOne({ _id: teacherId }, { password: 0, emailOtp: 0 })
        return teacher

    }


    async update(req: Request, body: UpdateDTO) {
        const { name, subject, paymentWay } = body
        const { secure_url, public_id } = req.body.image
        const teacherUpdated = await this.teacherRepository.updateOne(
            { _id: req['user']._id },
            { name, subject, paymentWay, picture: { secure_url, public_id } }
        )
        return teacherUpdated
    }

    async delete(req: Request) {
        const teacher = await this.teacherRepository.findOne({_id:req['user']._id })
        if(!teacher) {
            throw new NotFoundException("teacher not found")
        }

        if(teacher.picture?.public_id) {
            await this.cloudService.deleteFile(teacher.picture?.public_id)
        }
        
        

        const teacherUpdated = await this.teacherRepository.deleteOne({ _id: req['user']._id })
        return teacherUpdated
    }

    
}
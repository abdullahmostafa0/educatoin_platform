import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { JwtService, JwtSignOptions } from "@nestjs/jwt";
import { StudentRepository } from "src/DB/models/Student/student.repository";
import { TeacherRepository } from "src/DB/models/Teacher/teacher.repository";
export const tokenTypes = {
    access: 'access',
    refresh: 'refresh'
}
@Injectable()
export class TokenService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly teacherRepository: TeacherRepository,
        private readonly studentRepository: StudentRepository,
    ) { }

    sign(payload: object, options: JwtSignOptions) {
        return this.jwtService.sign(
            payload,
            options
        )
    }
    verify(token: string, options: JwtSignOptions) {
        return this.jwtService.verify(token, options)
    }
    async decodeTokenTeacher(authorization: string, tokenType = tokenTypes.access) {
        try {
            const [barrer, token] = authorization?.split(" ") || []
            if (!barrer || !token) {
                throw new BadRequestException(`In-valid ${tokenType} token`);
            }


            const decoded = this.verify(token, { secret: tokenType == tokenTypes.access ? process.env.USER_ACCESS_TOKEN : process.env.USER_REFRESH_TOKEN })
            if (!decoded?.id) {
                throw new BadRequestException(`In-valid ${tokenType} token payload`);
            }
            const user = await this.teacherRepository.findOne({ _id: decoded.id })

            if (!user) {
                throw new NotFoundException("user not found")
            }

            return user


        } catch (error) {
            throw new InternalServerErrorException(error)
        }
    }

    async decodeTokenStudent(authorization: string, tokenType = tokenTypes.access) {
        try {
            const [barrer, token] = authorization?.split(" ") || []
            if (!barrer || !token) {
                throw new BadRequestException(`In-valid ${tokenType} token`);
            }


            const decoded = this.verify(token, { secret: tokenType == tokenTypes.access ? process.env.USER_ACCESS_TOKEN : process.env.USER_REFRESH_TOKEN })
            if (!decoded?.id) {
                throw new BadRequestException(`In-valid ${tokenType} token payload`);
            }
            const user = await this.studentRepository.findOne({ _id: decoded.id })

            if (!user) {
                throw new NotFoundException("student not found")
            }

            return user


        } catch (error) {
            throw new InternalServerErrorException(error)
        }
    }
}
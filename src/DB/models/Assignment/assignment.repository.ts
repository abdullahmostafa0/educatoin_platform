import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { TypeAssignment } from "./assignment.model";

@Injectable()
export class AssignmentRepository {
    constructor(
        @InjectModel("Assignment") private readonly assignmentModel: Model<TypeAssignment>
    ) {}

    async create(data: any) {
        return await this.assignmentModel.create(data);
    }

    async findOne(filter: any) {
        return await this.assignmentModel.findOne(filter).populate('student', 'name email').populate('lesson', 'title course');
    }

    async findMany(filter: any) {
        return await this.assignmentModel.find(filter).populate('student', 'name email').populate('lesson', 'title course');
    }

    async findById(id: Types.ObjectId) {
        return await this.assignmentModel.findById(id).populate('student', 'name email').populate('lesson', 'title course');
    }

    async updateById(id: Types.ObjectId, data: any) {
        return await this.assignmentModel.findByIdAndUpdate(id, data, { new: true }).populate('student', 'name email').populate('lesson', 'title course');
    }

    async deleteById(id: Types.ObjectId) {
        return await this.assignmentModel.findByIdAndDelete(id);
    }

    async findByStudent(studentId: Types.ObjectId) {
        return await this.assignmentModel.find({ student: studentId }).populate('student', 'name email').populate('lesson', 'title course');
    }

    async findByLesson(lessonId: Types.ObjectId) {
        return await this.assignmentModel.find({ lesson: lessonId }).populate('student', 'name email').populate('lesson', 'title course');
    }
}
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Service, ServiceDocument } from '../schemas/service.schema';
import { CreateServiceDto, UpdateServiceDto } from '../dto/service.dto';

@Injectable()
export class ServiceService {
  constructor(
    @InjectModel(Service.name) private serviceModel: Model<ServiceDocument>,
  ) {}

  async getAllServices(): Promise<Service[]> {
    return this.serviceModel.find({ isActive: true }).sort({ createdAt: -1 }).exec();
  }

  async getAllServicesAdmin(): Promise<Service[]> {
    return this.serviceModel.find().sort({ createdAt: -1 }).exec();
  }

  async getServiceById(id: string): Promise<Service> {
    const service = await this.serviceModel.findById(id).exec();
    if (!service) {
      throw new NotFoundException('Service not found');
    }
    return service;
  }

  async createService(createServiceDto: CreateServiceDto, userId: string): Promise<Service> {
    const service = new this.serviceModel({
      ...createServiceDto,
      createdBy: userId,
    });
    return service.save();
  }

  async updateService(
    id: string,
    updateServiceDto: UpdateServiceDto,
    userId: string,
    userRole: number,
  ): Promise<Service> {
    const service = await this.serviceModel.findById(id).exec();
    if (!service) {
      throw new NotFoundException('Service not found');
    }

    // Only admin or creator can update
    const isAdmin = userRole === 2;
    const userIdStr = userId.toString();
    const createdByStr = service.createdBy?.toString() ?? '';
    
    if (!isAdmin && createdByStr !== userIdStr) {
      throw new ForbiddenException('You are not authorized to update this service');
    }

    const updatedService = await this.serviceModel
      .findByIdAndUpdate(id, { ...updateServiceDto, updatedAt: new Date() }, { new: true })
      .exec();

    if (!updatedService) {
      throw new NotFoundException('Service not found after update');
    }

    return updatedService;
  }

  async deleteService(id: string, userId: string, userRole: number): Promise<void> {
    const service = await this.serviceModel.findById(id).exec();
    if (!service) {
      throw new NotFoundException('Service not found');
    }

    // Only admin or creator can delete
    const isAdmin = userRole === 2;
    const userIdStr = userId.toString();
    const createdByStr = service.createdBy?.toString() ?? '';
    
    if (!isAdmin && createdByStr !== userIdStr) {
      throw new ForbiddenException('You are not authorized to delete this service');
    }

    await this.serviceModel.findByIdAndDelete(id).exec();
  }
}

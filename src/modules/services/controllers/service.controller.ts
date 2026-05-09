import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Param, 
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ServiceService } from '../services/service.service';
import { CreateServiceDto, UpdateServiceDto } from '../dto/service.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { APP_CONSTANT } from '../../../common/constant/app_constant';
import { User } from '../../../common/decorators/user.decorator';

@ApiTags('services')
@ApiBearerAuth()
@Controller('services')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ServiceController {
  constructor(private readonly serviceService: ServiceService) {}

  @Get()
  @Roles(APP_CONSTANT.ROLE.USER, APP_CONSTANT.ROLE.ADMIN)
  @ApiOperation({ summary: 'Get all active services' })
  @ApiResponse({ status: 200, description: 'Services retrieved successfully' })
  async getAllServices() {
    const services = await this.serviceService.getAllServices();
    
    return {
      success: true,
      data: services,
      message: 'Services retrieved successfully',
    };
  }

  @Get('admin/all')
  @Roles(APP_CONSTANT.ROLE.ADMIN)
  @ApiOperation({ summary: 'Get all services (admin)' })
  @ApiResponse({ status: 200, description: 'Services retrieved successfully' })
  async getAllServicesAdmin() {
    const services = await this.serviceService.getAllServicesAdmin();
    
    return {
      success: true,
      data: services,
      message: 'Services retrieved successfully',
    };
  }

  @Get(':id')
  @Roles(APP_CONSTANT.ROLE.USER, APP_CONSTANT.ROLE.ADMIN)
  @ApiOperation({ summary: 'Get service by ID' })
  @ApiResponse({ status: 200, description: 'Service retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  async getServiceById(@Param('id') id: string) {
    const service = await this.serviceService.getServiceById(id);
    
    return {
      success: true,
      data: service,
      message: 'Service retrieved successfully',
    };
  }

  @Post()
  @Roles(APP_CONSTANT.ROLE.USER, APP_CONSTANT.ROLE.ADMIN)
  @ApiOperation({ summary: 'Create new service' })
  @ApiResponse({ status: 201, description: 'Service created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async createService(@Body() createServiceDto: CreateServiceDto, @User('id') userId: string) {
    const service = await this.serviceService.createService(createServiceDto, userId);
    
    return {
      success: true,
      data: service,
      message: 'Service created successfully',
    };
  }

  @Put(':id')
  @Roles(APP_CONSTANT.ROLE.USER, APP_CONSTANT.ROLE.ADMIN)
  @ApiOperation({ summary: 'Update service' })
  @ApiResponse({ status: 200, description: 'Service updated successfully' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - not the owner' })
  async updateService(
    @Param('id') id: string,
    @Body() updateServiceDto: UpdateServiceDto,
    @User('id') userId: string,
    @User('role') userRole: number,
  ) {
    const service = await this.serviceService.updateService(id, updateServiceDto, userId, userRole);
    
    return {
      success: true,
      data: service,
      message: 'Service updated successfully',
    };
  }

  @Delete(':id')
  @Roles(APP_CONSTANT.ROLE.USER, APP_CONSTANT.ROLE.ADMIN)
  @ApiOperation({ summary: 'Delete service' })
  @ApiResponse({ status: 200, description: 'Service deleted successfully' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - not the owner' })
  async deleteService(@Param('id') id: string, @User('id') userId: string, @User('role') userRole: number) {
    await this.serviceService.deleteService(id, userId, userRole);
    
    return {
      success: true,
      message: 'Service deleted successfully',
    };
  }
}

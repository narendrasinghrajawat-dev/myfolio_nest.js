import { IsString, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ description: 'Service title', example: 'Mobile App Development' })
  @IsString()
  title: string;

  @ApiProperty({ description: 'Service description', example: 'Cross-platform mobile apps using Flutter' })
  @IsString()
  description: string;

  @ApiProperty({ description: 'Icon name', example: 'smartphone', required: false })
  @IsString()
  @IsOptional()
  icon?: string;

  @ApiProperty({ description: 'Color code', example: '#2196F3', required: false })
  @IsString()
  @IsOptional()
  color?: string;

  @ApiProperty({ description: 'Is service active', example: true, required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class UpdateServiceDto {
  @ApiProperty({ description: 'Service title', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ description: 'Service description', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Icon name', required: false })
  @IsString()
  @IsOptional()
  icon?: string;

  @ApiProperty({ description: 'Color code', required: false })
  @IsString()
  @IsOptional()
  color?: string;

  @ApiProperty({ description: 'Is service active', required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

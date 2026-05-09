import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'educations' })
export class Education {
  @Prop({ required: true })
  institution: string;

  @Prop({ required: true })
  degree: string;

  @Prop({ required: true })
  field: string;
 
  @Prop({ required: true })
  startDate: string;

  @Prop({ required: false })
  endDate: string;

  @Prop({ required: false })
  description: string;

  @Prop({ required: true })
  createdBy: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export type EducationDocument = Education & Document;
export const EducationSchema = SchemaFactory.createForClass(Education);

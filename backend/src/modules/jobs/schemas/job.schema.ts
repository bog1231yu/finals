import 'reflect-metadata';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type JobDocument = Job & Document;

export enum JobStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CLOSED = 'closed',
}

@Schema({ timestamps: true })
export class Job {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({ required: true })
  category!: string;

  @Prop({ required: true })
  location!: string;

  @Prop()
  minSalary?: number;

  @Prop()
  maxSalary?: number;

  @Prop()
  currency?: string;

  @Prop({ type: [String], default: [] })
  requirements!: string[];

  @Prop({ type: [String], default: [] })
  benefits!: string[];

  @Prop()
  jobType?: string; // full-time, part-time, contract, etc.

  @Prop()
  experience?: string; // junior, middle, senior, etc.

  @Prop({ type: Types.ObjectId, ref: 'Company', required: true })
  company!: Types.ObjectId;

  @Prop({ type: String, enum: JobStatus, default: JobStatus.PENDING })
  status!: JobStatus;

  @Prop({ type: Types.ObjectId, ref: 'User', nullable: true })
  approvedBy?: Types.ObjectId;

  @Prop({ type: Date, nullable: true })
  approvedAt?: Date;

  @Prop({ type: String, nullable: true })
  rejectionReason?: string;

  @Prop({ default: 0 })
  applicantCount!: number;

  @Prop({ default: false })
  isClosed!: boolean;

  @Prop({ type: Date, nullable: true })
  closedAt?: Date;

  @Prop()
  applicationDeadline?: Date;
}

export const JobSchema = SchemaFactory.createForClass(Job);

// Indexes for better search performance
JobSchema.index({ title: 'text', description: 'text', category: 'text' });
JobSchema.index({ location: 1 });
JobSchema.index({ category: 1 });
JobSchema.index({ company: 1 });
JobSchema.index({ status: 1 });
JobSchema.index({ createdAt: -1 });
JobSchema.index({ minSalary: 1, maxSalary: 1 });

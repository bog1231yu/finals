import 'reflect-metadata';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ApplicationDocument = Application & Document;

export enum ApplicationStatus {
  SUBMITTED = 'submitted',
  REVIEWED = 'reviewed',
  REJECTED = 'rejected',
  ACCEPTED = 'accepted',
  WITHDRAWN = 'withdrawn',
}

@Schema({ timestamps: true })
export class Application {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Job', required: true })
  job!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Company', required: true })
  company!: Types.ObjectId;

  @Prop({ required: true })
  cvPath!: string;

  @Prop()
  coverLetter?: string;

  @Prop({ type: String, enum: ApplicationStatus, default: ApplicationStatus.SUBMITTED })
  status!: ApplicationStatus;

  @Prop({ type: Date })
  submittedAt: Date;

  @Prop({ type: Date, nullable: true })
  reviewedAt?: Date;

  @Prop({ type: String, nullable: true })
  reviewNotes?: string;

  @Prop({ type: Boolean, default: false })
  isViewed: boolean;

  @Prop({ type: Date, nullable: true })
  viewedAt?: Date;

  @Prop({ type: Date, nullable: true })
  rejectedAt?: Date;

  @Prop({ type: String, nullable: true })
  rejectionReason?: string;
}

export const ApplicationSchema = SchemaFactory.createForClass(Application);

// Indexes for better query performance
ApplicationSchema.index({ user: 1, job: 1 }, { unique: true });
ApplicationSchema.index({ job: 1 });
ApplicationSchema.index({ company: 1 });
ApplicationSchema.index({ user: 1 });
ApplicationSchema.index({ status: 1 });
ApplicationSchema.index({ createdAt: -1 });
ApplicationSchema.index({ isViewed: 1 });

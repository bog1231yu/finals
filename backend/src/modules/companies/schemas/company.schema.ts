import 'reflect-metadata';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import * as bcrypt from 'bcryptjs';

export type CompanyDocument = Company & Document;

export enum CompanyStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  BANNED = 'banned',
}

@Schema({ timestamps: true })
export class Company {
  @Prop({ required: true, unique: true })
  email!: string;

  @Prop({ required: true })
  password!: string;

  @Prop({ required: true })
  companyName!: string;

  @Prop()
  description?: string;

  @Prop()
  website?: string;

  @Prop()
  phone?: string;

  @Prop()
  logo?: string;

  @Prop()
  address?: string;

  @Prop()
  city?: string;

  @Prop()
  country?: string;

  @Prop({ type: String, enum: CompanyStatus, default: CompanyStatus.PENDING })
  status!: CompanyStatus;

  @Prop({ type: Types.ObjectId, ref: 'User', nullable: true })
  approvedBy?: Types.ObjectId;

  @Prop({ type: Date, nullable: true })
  approvedAt?: Date;

  @Prop({ type: String, nullable: true })
  rejectionReason?: string;

  @Prop({ default: true })
  isActive!: boolean;

  @Prop({ type: Date })
  lastLogin?: Date;
}

export const CompanySchema = SchemaFactory.createForClass(Company);

CompanySchema.pre('save', async function (next: any) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

CompanySchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

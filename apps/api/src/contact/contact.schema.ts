import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ContactDocument = HydratedDocument<Contact>;

@Schema({
  timestamps: true,
  versionKey: false
})
export class Contact {
  @Prop({ required: true, trim: true, maxlength: 80 })
  name!: string;

  @Prop({ required: true, trim: true, lowercase: true, maxlength: 120 })
  email!: string;

  @Prop({ required: true, trim: true, maxlength: 1200 })
  message!: string;

  createdAt?: Date;
  updatedAt?: Date;
}

export const ContactSchema = SchemaFactory.createForClass(Contact);

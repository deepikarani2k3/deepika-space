import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { ContactDto } from "./contact.dto";
import { Contact } from "./contact.schema";

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(@InjectModel(Contact.name) private readonly contactModel: Model<Contact>) {}

  async submitContact(contact: ContactDto) {
    this.logger.log(`New contact submission from ${contact.email}`);
    const createdContact = await this.contactModel.create(contact);

    return {
      success: true,
      message: "Message received successfully.",
      submittedAt: createdContact.createdAt?.toISOString?.() ?? new Date().toISOString()
    };
  }
}

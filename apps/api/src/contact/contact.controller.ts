import { Body, Controller, Post } from "@nestjs/common";

import { ContactDto } from "./contact.dto";
import { ContactService } from "./contact.service";

@Controller("contact")
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  submit(@Body() contactDto: ContactDto) {
    return this.contactService.submitContact(contactDto);
  }
}

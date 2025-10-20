import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ContactService } from './contact.service';
import { CreateContactDto } from './dto/contact.dto';
import { Contact } from './contact.entity';

@Controller('contacts')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  create(@Body() createContactDto: CreateContactDto): Promise<Contact> {
    return this.contactService.create(createContactDto);
  }

  @Get()
  findAll(): Promise<Contact[]> {
    return this.contactService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Contact | null> {
    return this.contactService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() updateContactDto: CreateContactDto): Promise<Contact | null> {
    return this.contactService.update(id, updateContactDto);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.contactService.remove(id);
  }
}

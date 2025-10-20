import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './contact.entity';
import { CreateContactDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(Contact)
    private contactRepository: Repository<Contact>,
  ) {}

  async create(createContactDto: CreateContactDto): Promise<Contact> {
    try {
      const contact = this.contactRepository.create(createContactDto);
      return await this.contactRepository.save(contact);
    } catch (error) {
      console.error('🔥 ERROR in create():', error);
      throw error;
    }
  }

  async findAll(): Promise<Contact[]> {
    try {
      return await this.contactRepository.find();
    } catch (error) {
      console.error('🔥 ERROR in findAll():', error);
      throw error;
    }
  }

  async findOne(id: number): Promise<Contact | null> {
    try {
      return await this.contactRepository.findOneBy({ id });
    } catch (error) {
      console.error('🔥 ERROR in findOne():', error);
      throw error;
    }
  }

  async update(id: number, updateContactDto: CreateContactDto): Promise<Contact | null> {
    try {
      await this.contactRepository.update(id, updateContactDto);
      return this.findOne(id);
    } catch (error) {
      console.error('🔥 ERROR in update():', error);
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.contactRepository.delete(id);
    } catch (error) {
      console.error('🔥 ERROR in remove():', error);
      throw error;
    }
  }
}

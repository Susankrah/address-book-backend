import { Repository } from 'typeorm';
import { Contact } from './contact.entity';
import { CreateContactDto } from './dto/contact.dto';
export declare class ContactService {
    private contactRepository;
    constructor(contactRepository: Repository<Contact>);
    create(createContactDto: CreateContactDto): Promise<Contact>;
    findAll(): Promise<Contact[]>;
    findOne(id: number): Promise<Contact | null>;
    update(id: number, updateContactDto: CreateContactDto): Promise<Contact | null>;
    remove(id: number): Promise<void>;
}

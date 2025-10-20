"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const contact_entity_1 = require("./contact.entity");
let ContactService = class ContactService {
    contactRepository;
    constructor(contactRepository) {
        this.contactRepository = contactRepository;
    }
    async create(createContactDto) {
        try {
            const contact = this.contactRepository.create(createContactDto);
            return await this.contactRepository.save(contact);
        }
        catch (error) {
            console.error('🔥 ERROR in create():', error);
            throw error;
        }
    }
    async findAll() {
        try {
            return await this.contactRepository.find();
        }
        catch (error) {
            console.error('🔥 ERROR in findAll():', error);
            throw error;
        }
    }
    async findOne(id) {
        try {
            return await this.contactRepository.findOneBy({ id });
        }
        catch (error) {
            console.error('🔥 ERROR in findOne():', error);
            throw error;
        }
    }
    async update(id, updateContactDto) {
        try {
            await this.contactRepository.update(id, updateContactDto);
            return this.findOne(id);
        }
        catch (error) {
            console.error('🔥 ERROR in update():', error);
            throw error;
        }
    }
    async remove(id) {
        try {
            await this.contactRepository.delete(id);
        }
        catch (error) {
            console.error('🔥 ERROR in remove():', error);
            throw error;
        }
    }
};
exports.ContactService = ContactService;
exports.ContactService = ContactService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(contact_entity_1.Contact)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ContactService);
//# sourceMappingURL=contact.service.js.map
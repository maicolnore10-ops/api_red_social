import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'; // 👈 Agrupados los exceptions
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schemas';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create.user.dto';
import * as bcrypt from 'bcrypt';
import { ResponseHelper } from 'src/common/helpers/response.helper';
import { SearchUserDto } from './dto/search-user.dto';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(dto: CreateUserDto) {
    const exists = await this.userModel.findOne({ correo: dto.correo });

    if (exists) {
      throw new BadRequestException('Correo ya registrado');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.userModel.create({
      ...dto,
      password: hashedPassword,
    });
    
    // Opcional: Remover la contraseña de la respuesta por seguridad
    const userObj = user.toObject();
    delete (userObj as any).password;
    return ResponseHelper.succes(userObj, 201);
  }

  async findAll(search: SearchUserDto) {
    const filter: any = { activo: true };

    if (search.nombre) {
      filter.nombre = {
        $regex: search.nombre,
        $options: 'i',
      };
    }

    const page = Number(search.page) || 1;
    const limit = Number(search.limit) || 10;

    const data = await this.userModel
      .find(filter)
      .populate('rol_id')
      .skip((page - 1) * limit)
      .limit(limit)
      .exec(); // 👈 Añadido .exec() buena práctica en NestJS

    const total = await this.userModel.countDocuments(filter).exec();

    return ResponseHelper.succes({ total, page, limit, data });
  }

  async findOne(id: string) {
    const user = await this.userModel.findById(id).populate('rol_id').exec();
    
    if (!user) {
      throw new NotFoundException('Usuario no encontrado'); // 👈 Cambiado a NotFoundException (404) es más semántico
    }
    
    return ResponseHelper.succes(user);
  }

  async update(id: string, dto: CreateUserDto) {
    // 1. Buscamos si existe el usuario antes
    const user = await this.userModel.findById(id);
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    // 2. Copiamos el DTO para no mutar el parámetro original de forma insegura
    const updateData = { ...dto };

    // 3. Encriptamos si mandó una nueva contraseña
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }

    // 4. Pasamos los datos modificados { new: true } para retornar el usuario ya actualizado
    const updatedUser = await this.userModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
    
    return ResponseHelper.succes(updatedUser);
  }

  async remove(id: string) {
    // 👈 Cambiado a { new: true } para que ResponseHelper devuelva el usuario con activo: false
    const deletedUser = await this.userModel.findByIdAndUpdate(
      id, 
      { activo: false }, 
      { new: true }
    ).exec();

    if (!deletedUser) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return ResponseHelper.succes(deletedUser);
  }
}
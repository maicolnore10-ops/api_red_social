import { PartialType } from "@nestjs/swagger";
import { CreateUserDto } from "./create.user.dto";

/**
 * DTO para actualizar un usuario
 * PartialType convierte todas las propiedades
 * CreateUserDto campos opcionales
 */

export class UpdateUserDto extends PartialType(
    CreateUserDto,
){}

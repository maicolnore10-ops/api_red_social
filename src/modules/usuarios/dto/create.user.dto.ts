import { IsEmail, IsNotEmpty, IsString, MinLength, MaxLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
    @ApiProperty({
        description: 'Nombre del usuario',
        example: 'Usuario',
        minLength: 3,
        maxLength: 50,
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(3,{ message: 'El nombre debe tener al menos 3 caracteres' })
    @MaxLength(50,{ message: 'El nombre no puede tener mas de 50 caracteres' })
    nombre!: string;

    @ApiProperty({
        description: 'Correo electronico del usuario',
        example: 'usuario@gmail.com',
        maxLength: 50,
    })
    @IsEmail()
    @IsNotEmpty()
    @MaxLength(50,{ message: 'El correo electronico no puede tener mas de 50 caracteres' })
    correo!: string;

    @ApiProperty({
        description: 'Contraseña del usuario',
        example: '123456789',
        minLength: 8,
        maxLength: 20,
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(8,{ message: 'La contraseña debe tener al menos 8 caracteres' })
    @MaxLength(20,{ message: 'La contraseña no puede tener mas de 20 caracteres' })
    password!: string;

    @ApiProperty()
    @IsString()
    rol_id!: string;
}
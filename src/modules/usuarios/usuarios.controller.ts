import { ApiTags } from '@nestjs/swagger';
import { UsuariosService } from './usuarios.service';
import { Controller, Post, Body, Get, Param, Put, Delete, Search,Query } from '@nestjs/common';
import { CreateUserDto } from './dto/create.user.dto';
import { SearchUserDto } from './dto/search-user.dto';
import { UpdateUserDto } from './dto/update-user-dto';

@ApiTags('Usuarios')
@Controller('usuarios')

export class UsuariosController {
    constructor(
        private readonly Service:
            UsuariosService
    ) { }

    @Post()
    create(
        @Body() dto: CreateUserDto
    ) {
        return this.Service.create(dto);
    }

    @Get()
    findAll(
        @Query()
        Search: SearchUserDto
    ) {
        return this.Service.findAll(Search);
    }

    @Get(':id')
    findOne(
        @Param('id') id: string
    ) {
        return this.Service.findOne(id);
    }

    @Put(':id')
  Update(
    @Param('id')
    id:string,
    @Body() 
    dto: CreateUserDto
  ){
    return this.Service.update(id, dto);
  }

    @Delete(':id')
    remove(
        @Param('id') id: string
    ) {
        return this.Service.remove(id);
    }
    

}
import { Controller  } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRolesDto } from './dto/create-roles-dto';
import { Post, Body, Get, Param, Put, Delete, Patch } from '@nestjs/common';
import { UpdateRolesDto } from './dto/update-roles.dto';

@Controller('roles')
export class RolesController {
    constructor(
        private readonly service:
        RolesService,
    ) {}

    /**
     * Metodo para crear un nuevo rol
     */
    @Post()
    async create(
        @Body() 
        dto: CreateRolesDto,
    ){
        return this.service.create(
            dto
        );
    }

    /** 
     * Metodo para obtener todos los roles
     */

    @Get()
    findAll(){
        return this.service.findAll();
    }

    /**
     * consultar roles inactivos
     */

    @Get('inactivos')
    findInactive(){
        return this.service.findInactive();
    }

    /** 
     * Metodo para obtener un rol por su id
     */
    
    @Get(':id')
    findOne(
        @Param('id') id: string,
    ){
        return this.service.findOne(id);
    }

    /** 
     * Metodo para actualizar un rol por su id
     */
    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() dto: UpdateRolesDto,
    ){
        return this.service.update(id, dto);
    }

    /** 
     * Metodo para eliminar un rol por su id
     */
    @Delete(':id')
    removeDelete(
        @Param('id') id: string,
    ){
        return this.service.remove(id);
    }

    /**
     * Metodo para actualizar un rol parcialmente
     */

    @Patch(':id')
    partialUpdate(
        @Param('id') id: string,
        @Body() dto: UpdateRolesDto,
    ){
        return this.service.updatePartial(id, dto);
    }

    /**
     * restaurar rol eliminado
     */

    @Put(':id/restaurar')
    restore(
        @Param('id') id: string,
    ){
        return this.service.restore(id);
    }

    /**
     * elimniacion logica
     */

    @Delete(':id')
    removelogica(
        @Param('id') id: string,
    ){
        return this.service.remove(id);
    }


    
}
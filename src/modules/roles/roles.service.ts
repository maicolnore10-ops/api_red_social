import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Roles, RolesDocument } from './schemas/roles.schema';
import { ResponseHelper } from 'src/common/helpers/response.helper';
import { CreateRolesDto } from './dto/create-roles-dto';
import { UpdateRolesDto } from './dto/update-roles.dto';

@Injectable()
export class RolesService {
    constructor(
        @InjectModel(Roles.name)
        private rolesModel:
            Model<RolesDocument>,
    ) 
    {}

    /**
     * Método para crear un nuevo rol
     */
    async create(
        dto:CreateRolesDto,
    ){
        const roles=
        await this.rolesModel.create(dto);

        return ResponseHelper.succes(
            roles,
            201,
        );
    }
    /**
     * Metodo para consultar roles
     */

    async findAll(){
        const roles=
        await this.rolesModel.find({activo:true});

        return ResponseHelper.succes(roles);    
    }

    /**
     * consultar un rol eliminados
     */

    async findInactive(){
        const roles= await this.rolesModel.find({activo:false});

        return ResponseHelper.succes(roles);
    }
    

    /**
     * Buscar un rol por id
     */

    async findOne(id:string){
        const roles= await this.rolesModel.findById(id);

        if(!roles){
            throw new NotFoundException('No se encontro el rol');
        }

        return ResponseHelper.succes(roles);
    }

    

    /**
     * Actualizar un rol
     */

    async update(id:string,dto:UpdateRolesDto) {
        const roles= await this.rolesModel.findByIdAndUpdate(id);
        if(!roles){
            throw new NotFoundException('No se encontro el rol');
        }
        const updatedRoles= await this.rolesModel.findByIdAndUpdate(id,dto,{new:true});
        return ResponseHelper.succes(updatedRoles);

    }


    /**
     * ACTUALIZAR UN ROL PARCIALMENTE
     */

    async updatePartial(id:string,dto:UpdateRolesDto) {
        const roles= await this.rolesModel.findByIdAndUpdate(id);
        if(!roles){
            throw new NotFoundException('No se encontro el rol');
        }
        const updatedRoles= await this.rolesModel.findByIdAndUpdate(id,{$set:dto},{new:true});
        return ResponseHelper.succes(updatedRoles);
    }

    /**
     * eliminacion logica
     */

    async remove(id:string){
        const roles= await this.rolesModel.findById(id);

        if(!roles){
            throw new NotFoundException('No se encontro el rol');
        }

        const deleteRoles = await this.rolesModel.findByIdAndUpdate(id,{activo:false,},{new:true});
        return ResponseHelper.succes(roles);
    }

    /**
     * Restaurar rol eliminado
     */

    async restore(id:string){
        const roles= await this.rolesModel.findById(id,);

        if(!roles){
            throw new NotFoundException('No se encontro el rol');
        }

        const deleteRoles = await this.rolesModel.findByIdAndUpdate(id,{activo:true,},{new:true});
        return ResponseHelper.succes(roles);
    }


}

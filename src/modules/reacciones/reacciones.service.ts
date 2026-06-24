import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ToggleReaccionDto } from './dto/toggle-reaccion.dto';
import { Reaccion, ReaccionDocument } from './schemas/reaccion.schema';

@Injectable()
export class ReaccionesService {
  constructor(
    @InjectModel(Reaccion.name) 
    private readonly reaccionModel: Model<ReaccionDocument>, // 1. Usar ReaccionDocument aquí
  ) {}

  async toggle(dto: ToggleReaccionDto): Promise<{ mensaje: string; reaccionado: boolean }> {
    const { usuario, publicacion, tipo } = dto;

    
    const reaccionExistente = await this.reaccionModel.findOne({ usuario, publicacion }).exec();

    if (reaccionExistente) {
      if (reaccionExistente.tipo === tipo) {
        
        await reaccionExistente.deleteOne(); 
        return { mensaje: 'Reacción eliminada', reaccionado: false };
      } 
      
      reaccionExistente.tipo = tipo;
      await reaccionExistente.save();
      return { mensaje: `Reacción cambiada a ${tipo} con éxito`, reaccionado: true };
    }

    const nuevaReaccion = new this.reaccionModel({ usuario, publicacion, tipo });
    await nuevaReaccion.save();
    return { mensaje: 'Reacción añadida con éxito', reaccionado: true };
  }

  async findByPublicacion(publicacionId: string): Promise<ReaccionDocument[]> {
    return await this.reaccionModel
      .find({ publicacion: publicacionId })
      .populate('usuario')
      .exec();
  }
}
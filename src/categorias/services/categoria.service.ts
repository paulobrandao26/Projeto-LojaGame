import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, ILike, Repository } from 'typeorm';
import { Categoria } from '../entities/categorias.entity';

@Injectable()
export class categoriasService {
  constructor(
    @InjectRepository(Categoria)
    private categoriasRepository: Repository<Categoria>,
  ) {}

  async findAll(): Promise<Categoria[]> {
    return await this.categoriasRepository.find({
      relations: {
        produtos: true,
      },
    });
  }
  async findById(id: number): Promise<Categoria> {
    const categorias = await this.categoriasRepository.findOne({
      where: {
        id,
      },
      relations: {
        produtos: true,
      },
    });

    if (!categorias)
      throw new HttpException('Tema não encontrado!', HttpStatus.NOT_FOUND);

    return categorias;
  }

  async findAllByDescricao(descricao: string): Promise<Categoria[]> {
    return await this.categoriasRepository.find({
      where: {
        descricao: ILike(`%${descricao}%`),
      },
      relations: {
        produtos: true,
      },
    });
  }
  async create(categorias: Categoria): Promise<Categoria> {
    return await this.categoriasRepository.save(categorias);
  }

  async update(categorias: Categoria): Promise<Categoria> {
    await this.findById(categorias.id);
    return await this.categoriasRepository.save(categorias);
  }

  async delete(id: number): Promise<DeleteResult> {
    await this.findById(id);
    return await this.categoriasRepository.delete(id);
  }
}

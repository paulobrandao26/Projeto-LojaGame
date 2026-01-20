import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { DeleteResult } from 'typeorm/browser';
import { categoriasService } from '../../categorias/services/categoria.service';
import { produtos } from '../entities/produtos.entity';

@Injectable()
export class produtosService {
  constructor(
    @InjectRepository(produtos)
    private produtosRepository: Repository<produtos>,
    private categoriasService: categoriasService,
  ) {}

  async findAll(): Promise<produtos[]> {
    return await this.produtosRepository.find({
      relations: {
        categorias: true,
      },
    });
  }
  async findById(id: number): Promise<produtos> {
    const produtos = await this.produtosRepository.findOne({
      where: {
        id,
      },

      relations: {
        categorias: true,
      },
    });

    if (!produtos)
      throw new HttpException('Postagem não encontrada!', HttpStatus.NOT_FOUND);

    return produtos;
  }
  async findByIdTitulo(titulo: string): Promise<produtos[]> {
    return await this.produtosRepository.find({
      where: {
        titulo: ILike(`%${titulo}%`),
      },
      relations: {
        categorias: true,
      },
    });
  }
  async create(produtos: produtos): Promise<produtos> {
    await this.categoriasService.findById(produtos.categorias.id);
    return await this.produtosRepository.save(produtos);
  }
  async update(produtos: produtos): Promise<produtos> {
    await this.findById(produtos.id);
    await this.categoriasService.findById(produtos.categorias.id);
    return await this.produtosRepository.save(produtos);
  }
  async delete(id: number): Promise<DeleteResult> {
    await this.findById(id);
    return await this.produtosRepository.delete(id);
  }
}

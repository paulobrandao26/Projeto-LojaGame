import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { Categoria } from '../entities/categorias.entity';
import { categoriasService } from '../services/categoria.service';

@Controller('/categorias')
export class categoriaController {
  constructor(private readonly categoriasService: categoriasService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Categoria[]> {
    return this.categoriasService.findAll();
  }
  @Get('/:id')
  @HttpCode(HttpStatus.OK)
  findById(@Param('id', ParseIntPipe) id: number): Promise<Categoria> {
    return this.categoriasService.findById(id);
  }
  @Get('/descriçao/:descricao')
  @HttpCode(HttpStatus.OK)
  findAllBydescricao(
    @Param('descricao') descricao: string,
  ): Promise<Categoria[]> {
    return this.categoriasService.findAllByDescricao(descricao);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() categorias: Categoria): Promise<Categoria> {
    return this.categoriasService.create(categorias);
  }
  @Put()
  @HttpCode(HttpStatus.OK)
  update(@Body() categorias: Categoria): Promise<Categoria> {
    return this.categoriasService.update(categorias);
  }

  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.categoriasService.delete(id);
  }
}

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
import { produtos } from '../entities/produtos.entity';
import { produtosService } from '../services/produtos.service';

@Controller('/produtos')
export class produtosController {
  constructor(private readonly produtosService: produtosService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<produtos[]> {
    return this.produtosService.findAll();
  }
  @Get('/:id')
  @HttpCode(HttpStatus.OK)
  findById(@Param('id', ParseIntPipe) id: number): Promise<produtos> {
    return this.produtosService.findById(id);
  }
  @Get('/titulo/:titulo')
  @HttpCode(HttpStatus.OK)
  findByAllTitulo(@Param('titulo') titulo: string): Promise<produtos[]> {
    return this.produtosService.findByIdTitulo(titulo);
  }
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() produtos: produtos): Promise<produtos> {
    return this.produtosService.create(produtos);
  }
  @Put('/:id')
  @HttpCode(HttpStatus.OK)
  update(@Body() produtos: produtos): Promise<produtos> {
    return this.produtosService.update(produtos);
  }
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.produtosService.delete(id);
  }
}

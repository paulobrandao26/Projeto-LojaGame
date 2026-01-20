import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { categoriaController } from './controllers/categorias.controller';
import { Categoria } from './entities/categorias.entity';
import { categoriasService } from './services/categoria.service';

@Module({
  imports: [TypeOrmModule.forFeature([Categoria])],
  controllers: [categoriaController],
  providers: [categoriasService],
  exports: [categoriasService],
})
export class CategoriasModule {}

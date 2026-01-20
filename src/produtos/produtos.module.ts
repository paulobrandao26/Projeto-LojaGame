import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriasModule } from '../categorias/categorias.module';
import { produtosController } from './controllers/produtos.controller';
import { produtos } from './entities/produtos.entity';
import { produtosService } from './services/produtos.service';

@Module({
  imports: [TypeOrmModule.forFeature([produtos]), CategoriasModule],
  controllers: [produtosController],
  providers: [produtosService],
  exports: [],
})
export class ProdutosModule {}

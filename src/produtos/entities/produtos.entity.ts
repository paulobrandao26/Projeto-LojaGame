import { IsNotEmpty, IsNumber, Min } from 'class-validator';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Categoria } from '../../categorias/entities/categorias.entity';

@Entity({ name: 'tb_produtos' })
export class produtos {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({ length: 100, nullable: false })
  titulo: string;

  @IsNotEmpty()
  @Column({ length: 1000, nullable: false })
  plataforma: string;

  @IsNotEmpty()
  @Column({ length: 200, nullable: false })
  descricao: string;

  @IsNumber()
  @Min(0)
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  preco: number;

  @ManyToOne(() => Categoria, (categorias) => categorias.produtos, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'categoria_id' })
  categorias: Categoria;
}

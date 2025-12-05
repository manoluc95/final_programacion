import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('musica')
export class Musica {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  cancion: string;

  @Column({ type: 'varchar', length: 100 })
  artista: string;

  @Column({ type: 'varchar', length: 100 })
  album: string;

  @Column({ type: 'int' })
  anio: number;

  @Column({ type: 'int', comment: 'Duración en segundos' })
  duracion: number;

  @Column({ name: 'fecha_lanzamiento', type: 'date' })
  fechaLanzamiento: Date;

  @Column({ name: 'hora_estreno', type: 'time' })
  horaEstreno: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column({
    name: 'email_contacto',
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  emailContacto: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;
}

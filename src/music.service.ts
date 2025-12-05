import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Musica } from './musica.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MusicService {
  constructor(
    @InjectRepository(Musica)
    private musicRepository: Repository<Musica>,
  ) {}

  async findAll(artista?: string, titulo?: string): Promise<Musica[]> {
    const where = { activo: true };

    if (artista) {
      where['artista'] = artista;
    }

    if (titulo) {
      where['cancion'] = titulo;
    }

    return this.musicRepository.find({ where });
  }

  async findOne(id: number): Promise<Musica | null> {
    const musica = await this.musicRepository.findOneBy({ id, activo: true });
    if (!musica) {
      throw new NotFoundException(`Musica con ID ${id} no encontrado`);
    }
    return musica;
  }

  async remove(id: number): Promise<void> {
    const musica = await this.findOne(id);
    musica.activo = false;
    await this.musicRepository.save(musica);
  }
}

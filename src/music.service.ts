import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Musica } from './musica.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MusicService {
  constructor(
    @InjectRepository(Musica)
    private musicRepository: Repository<Musica>,
  ) {}

  async findAll(): Promise<Musica[]> {
    return this.musicRepository.find();
  }

  async findOne(id: number): Promise<Musica | null> {
    return this.musicRepository.findOneBy({ id });
  }

  async remove(id: number): Promise<void> {
    await this.musicRepository.delete(id);
  }
}

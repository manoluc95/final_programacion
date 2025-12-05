import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { MusicService } from './music.service';
import { Musica } from './musica.entity';

@Controller('music')
export class MusicController {
  constructor(private readonly musicService: MusicService) {}

  @Get()
  async findAll(
    @Query('artista') artista?: string,
    @Query('titulo') titulo?: string,
  ): Promise<Musica[]> {
    return this.musicService.findAll(artista, titulo);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.musicService.findOne(id);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.musicService.remove(id);
  }
}

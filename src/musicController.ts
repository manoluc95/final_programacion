import { Controller, Delete, Get, Param, ParseIntPipe } from '@nestjs/common';
import { MusicService } from './music.service';
import { Musica } from './musica.entity';

@Controller('music')
export class MusicController {
  constructor(private readonly musicService: MusicService) {}

  @Get()
  async findAll(): Promise<Musica[]> {
    return this.musicService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.musicService.findOne(id);
  }

  @Delete(':id')
  async remove(id: number): Promise<void> {
    return this.musicService.remove(id);
  }
}

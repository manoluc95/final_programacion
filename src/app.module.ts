import { Module } from '@nestjs/common';
import { MusicController } from './musicController';
import { MusicService } from './music.service';

@Module({
  imports: [],
  controllers: [MusicController],
  providers: [MusicService],
})
export class AppModule {}

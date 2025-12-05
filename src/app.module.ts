import { Module } from '@nestjs/common';
import { MusicController } from './music.controller';
import { MusicService } from './music.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Musica } from './musica.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'admin1234',
      database: 'spotify',
      entities: [Musica],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Musica]),
  ],
  controllers: [MusicController],
  providers: [MusicService],
})
export class AppModule {}

import { Test, TestingModule } from '@nestjs/testing';
import { MusicController } from './musicController';
import { MusicService } from './music.service';

describe('MusicController', () => {
  let appController: MusicController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MusicController],
      providers: [MusicService],
    }).compile();

    appController = app.get<MusicController>(MusicController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });
});

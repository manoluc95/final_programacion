import { Injectable } from '@nestjs/common';

@Injectable()
export class MusicService {
  getHello(): object {
    return {
      message: 'Welcome to the Music API!',
      endpoints: {
        '/music': 'GET - Retrieve a list of music tracks',
        // Add more endpoints as needed
      },
    };
  }
}

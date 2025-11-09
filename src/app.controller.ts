import { Controller, Get, Render, Req } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  root(@Req() req) {
    return {
      message: 'Welcome to Github Repository Viewer!',
      user: req.session.user,
    };
  }
}

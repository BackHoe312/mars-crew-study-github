import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { RepoService } from './repo/service/repo.service';
import { RepoController } from './repo/controller/repo.controller';
import { RepoModule } from './repo/repo.module';

@Module({
  imports: [ConfigModule.forRoot(), AuthModule, RepoModule],
  controllers: [AppController, RepoController],
  providers: [AppService, RepoService],
})
export class AppModule {}

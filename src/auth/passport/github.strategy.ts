import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Profile } from 'passport-github';
import { Strategy } from 'passport-github2';
import { AuthService } from '../service/auth.service';

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(private readonly authService: AuthService) {
    super({
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: 'http://localhost:3000/auth/github/callback',
      scope: ['user', 'repo'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: Profile) {
    return { accessToken, profile };
  }
}

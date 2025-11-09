import { Controller, Get, Param, Req, Res } from '@nestjs/common';
import { RepoService } from '../service/repo.service';

@Controller('repos')
export class RepoController {
  constructor(private readonly repoService: RepoService) {}

  @Get()
  async getRepos(@Req() req, @Res() res) {
    const user = req.session.user;
    const accessToken = req.session.accessToken;

    if (!user || !accessToken) {
      res.redirect('/');
      return;
    }

    try {
      const repos = await this.repoService.getUserRepos(accessToken);
      res.render('repos', { user, repos });
      return;
    } catch (e) {
      console.log('Error fetching repositories: ', e.message);
      res.redirect('/');
      return;
    }
  }

  @Get(':owner/:repo')
  async getRepoDetail(@Param() params, @Req() req, @Res() res) {
    const user = req.session.user;
    const accessToken = req.session.accessToken;

    if (!user || !accessToken) {
      res.redirect('/');
      return;
    }

    try {
      const details = await this.repoService.getReposDetails(
        accessToken,
        params.owner,
        params.repo,
      );
      const commits = await this.repoService.getReposCommits(
        accessToken,
        params.owner,
        params.repo,
      );

      res.render('repos-detail', { user, repos: details, commits });
      return;
    } catch (e) {
      console.log('Error fetching repository details: ', e.message);
      res.redirect('/repos');
      return;
    }
  }
}

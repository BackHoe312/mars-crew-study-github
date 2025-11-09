import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class RepoService {
  private readonly githubApiUrl = 'https://api.github.com';

  async getUserRepos(accessToken: string) {
    try {
      const response = await axios.get(`${this.githubApiUrl}/user/repos`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        params: { sort: 'updated', per_page: 100 },
      });

      return response.data.map((repo) => {
        return {
          ...repo,
          owner: repo.owner?.login,
          create_at: new Date(repo.created_at).toLocaleString(),
          updated_at: new Date(repo.updated_at).toLocaleString(),
        };
      });
    } catch (e) {
      console.log('Error getting user repositories', e.message);
      throw new Error('Failed to get user repositories');
    }
  }

  async getReposDetails(accessToken: string, owner: string, repo: string) {
    try {
      const response = await axios.get(
        `${this.githubApiUrl}/repos/${owner}/${repo}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        },
      );

      return {
        ...response.data,
        create_at: new Date(response.data.created_at).toLocaleString(),
        updated_at: new Date(response.data.updated_at).toLocaleString(),
      };
    } catch (e) {
      console.log('Error getting repository details', e.message);
      throw new Error('Failed to get repository details');
    }
  }

  async getReposCommits(accessToken: string, owner: string, repo: string) {
    try {
      const response = await axios.get(
        `${this.githubApiUrl}/repos/${owner}/${repo}/commits`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
          params: { per_page: 20 },
        },
      );

      return response.data.map((commit) => {
        return {
          sha: commit.sha,
          message: commit.commit.message,
          author: commit.commit.author.name,
          author_email: commit.commit.author.email,
          date: new Date(commit.commit.author.date).toLocaleString(),
          avatar_url: commit.author?.avatar_url || null,
          html_url: commit.html_url,
        };
      });
    } catch (e) {
      console.log('Error getting repository commits', e.message);
      throw new Error('Failed to get repository commits');
    }
  }
}

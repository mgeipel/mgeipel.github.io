import { Injectable, signal } from '@angular/core';
import { Post } from './post.model';
import postsData from './posts.json';

// Post metadata lives in posts.json so scripts/generate-feeds.mjs can read it too.
const POSTS: Post[] = postsData;

@Injectable({ providedIn: 'root' })
export class PostsService {
  private readonly posts = signal<Post[]>([...POSTS].sort((a, b) => b.date.localeCompare(a.date)));

  readonly allPosts = this.posts.asReadonly();

  getPost(id: string): Post | undefined {
    return this.posts().find((post) => post.id === id);
  }
}

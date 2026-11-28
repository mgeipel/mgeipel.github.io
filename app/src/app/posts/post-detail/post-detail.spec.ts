import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { PostDetail } from './post-detail';
import { PostsService } from '../posts.service';
import { Post } from '../post.model';

const basePost: Post = {
  id: 'test-post',
  title: 'Test Post',
  description: 'A test post.',
  date: '2026-01-01',
  pdfUrl: '#',
  contentUrl: '#',
};

async function render(post: Post): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    imports: [PostDetail],
    providers: [
      provideRouter([]),
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: PostsService, useValue: { getPost: () => post } },
    ],
  });
  const fixture = TestBed.createComponent(PostDetail);
  fixture.componentRef.setInput('id', post.id);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('PostDetail audio', () => {
  it('shows the AI generated audio player when the post has audio', async () => {
    const el = await render({ ...basePost, audioUrl: '/post-files/test-post/test-post.mp3' });
    const audio = el.querySelector<HTMLAudioElement>('.post-detail-audio audio');
    expect(audio).toBeTruthy();
    expect(audio!.getAttribute('src')).toBe('/post-files/test-post/test-post.mp3');
    expect(audio!.preload).toBe('none');
    expect(audio!.getAttribute('controlslist')).toBe('nodownload');
    expect(el.querySelector('.post-detail-audio figcaption')?.textContent).toContain(
      'AI generated audio',
    );
  });

  it('shows no audio player when the post has no audio', async () => {
    const el = await render(basePost);
    expect(el.querySelector('.post-detail-audio')).toBeNull();
  });
});

import { Injectable, signal } from '@angular/core';
import { Post } from './post.model';

const POSTS: Post[] = [
  {
    id: 'agentic-coding',
    title: "Agentic Software Development: Take the Director's Chair",
    description:
      "Why 'coding agent' undersells the job, and what it means to direct rather than micromanage AI-assisted development.",
    date: '2026-08-03',
    pdfUrl: '/post-files/agentic-coding/agentic-coding.pdf',
    contentUrl: '/post-files/agentic-coding/agentic-coding.html',
  },
  {
    id: 'how-much-data-do-you-need',
    title: 'How Much Data Do You Need?',
    description:
      'Data only has value in combination with a problem — why the amount of data you need depends on model complexity, not on collecting as much as possible.',
    date: '2026-08-23',
    pdfUrl: '/post-files/how-much-data-do-you-need/how-much-data-do-you-need.pdf',
    contentUrl: '/post-files/how-much-data-do-you-need/how-much-data-do-you-need.html',
    audioUrl: '/post-files/how-much-data-do-you-need/assets/how-much-data-do-you-need.mp3',
  },
  {
    id: 'ml-what-could-go-wrong',
    title: 'Machine Learning: What Could Go Wrong?',
    description:
      'A field guide to how machine learning models fail in practice — from problem-definition exploits to distribution shift — and how to guard against each.',
    date: '2026-09-06',
    pdfUrl: '/post-files/ml-what-could-go-wrong/ml-what-could-go-wrong.pdf',
    contentUrl: '/post-files/ml-what-could-go-wrong/ml-what-could-go-wrong.html',
    audioUrl: '/post-files/ml-what-could-go-wrong/assets/ml-what-could-go-wrong.mp3',
  },
  {
    id: 'industrial-machine-learning',
    title: 'Why Industrial Machine Learning is Hard',
    description:
      'Industrial machine learning has some particular challenges such as scarce labels, skewed data, costly exploration and poor observability. Not all is lost, though: there are a number of techniques to tackle them.',
    date: '2026-11-11',
    pdfUrl: '/post-files/industrial-machine-learning/industrial-machine-learning.pdf',
    contentUrl: '/post-files/industrial-machine-learning/industrial-machine-learning.html',
    audioUrl: '/post-files/industrial-machine-learning/assets/industrial-machine-learning.mp3',
  },
  {
    id: 'types-of-agent-skills',
    title: 'Mind the Gap: Which Agent Skills Your Project Actually Needs',
    description:
      'Start from what your agent lacks, not from the skills on offer: knowledge, process, methodology and tool skills each fill a different gap, and some gaps are best left to the model.',
    date: '2026-11-29',
    pdfUrl: '/post-files/types-of-agent-skills/types-of-agent-skills.pdf',
    contentUrl: '/post-files/types-of-agent-skills/types-of-agent-skills.html',
    audioUrl: '/post-files/types-of-agent-skills/assets/types-of-agent-skills.mp3',
  },
  {
    id: 'agentic-dev-methodology',
    title: 'New Agents Need New Processes',
    description:
      "Why agents haven't shown up in the productivity statistics yet: drop the practices built around human limits, keep the ones that manage complexity, and design new ones around what agents are good and bad at.",
    date: '2026-12-12',
    pdfUrl: '/post-files/agentic-dev-methodology/agentic-dev-methodology.pdf',
    contentUrl: '/post-files/agentic-dev-methodology/agentic-dev-methodology.html',
    audioUrl: '/post-files/agentic-dev-methodology/assets/agentic-dev-methodology.mp3',
  },
];

@Injectable({ providedIn: 'root' })
export class PostsService {
  private readonly posts = signal<Post[]>([...POSTS].sort((a, b) => b.date.localeCompare(a.date)));

  readonly allPosts = this.posts.asReadonly();

  getPost(id: string): Post | undefined {
    return this.posts().find((post) => post.id === id);
  }
}

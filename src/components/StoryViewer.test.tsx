import { act, fireEvent, render, screen } from '@testing-library/react';
import { StoryViewer } from './StoryViewer';
import type { Story } from '../types/story';

const stories: Story[] = [
  {
    id: 'story-1',
    username: 'alex',
    imageUrl: '/stories/story-1.svg',
    avatarUrl: '/avatars/alex.svg',
    alt: 'Sunlit pool beside a modern terrace.',
  },
  {
    id: 'story-2',
    username: 'sarah',
    imageUrl: '/stories/story-2.svg',
    avatarUrl: '/avatars/sarah.svg',
    alt: 'Warm desert sunset with silhouettes of hills.',
  },
];

beforeEach(() => {
  vi.useFakeTimers();

  vi.stubGlobal(
    'requestAnimationFrame',
    (callback: FrameRequestCallback) =>
      window.setTimeout(() => callback(performance.now()), 16),
  );

  vi.stubGlobal('cancelAnimationFrame', (id: number) => {
    window.clearTimeout(id);
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it('auto-advances five seconds after the image loads', () => {
  const onNext = vi.fn(() => true);

  render(
    <StoryViewer
      currentIndex={0}
      onClose={vi.fn()}
      onNext={onNext}
      onPrevious={vi.fn(() => false)}
      stories={stories}
    />,
  );

  expect(screen.getByText(/loading story/i)).toBeInTheDocument();

  fireEvent.load(screen.getByAltText(/sunlit pool/i));

  act(() => {
    vi.advanceTimersByTime(4999);
  });

  expect(onNext).not.toHaveBeenCalled();

  act(() => {
    vi.advanceTimersByTime(1);
  });

  expect(onNext).toHaveBeenCalledTimes(1);
});

it('exposes close and directional controls', () => {
  const onClose = vi.fn();
  const onNext = vi.fn(() => true);
  const onPrevious = vi.fn(() => false);

  render(
    <StoryViewer
      currentIndex={0}
      onClose={onClose}
      onNext={onNext}
      onPrevious={onPrevious}
      stories={stories}
    />,
  );

  fireEvent.click(screen.getByLabelText(/previous story/i));
  fireEvent.click(screen.getByLabelText(/next story/i));
  fireEvent.click(screen.getByLabelText(/close story viewer/i));

  expect(onPrevious).toHaveBeenCalledTimes(1);
  expect(onNext).toHaveBeenCalledTimes(1);
  expect(onClose).toHaveBeenCalledTimes(1);
});

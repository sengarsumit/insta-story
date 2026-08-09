import { LoadingCard } from './components/LoadingCard';
import { StoryPreviewRail } from './components/StoryPreviewRail';
import { StoryViewer } from './components/StoryViewer';
import { useStories } from './hooks/useStories';
import { useStoryPlayer } from './hooks/useStoryPlayer';

function App() {
  const { status, stories, message } = useStories();
  const { activeIndex, activeStory, isOpen, close, goNext, goPrevious, openAt } =
    useStoryPlayer(stories);

  return (
    <div className="page-shell">
      <main className="app-shell">
        <header className="app-header">
          <p className="eyebrow">Mobile Story Prototype</p>
          <h1>Stories</h1>
          <p className="app-copy">
            Tap a story to open the full-screen viewer. Each story advances after
            five seconds once the image is ready.
          </p>
        </header>

        {status === 'loading' && <LoadingCard />}

        {status === 'error' && (
          <section className="state-card" role="alert" aria-live="assertive">
            <h2>Stories could not be loaded</h2>
            <p>{message}</p>
          </section>
        )}

        {status === 'ready' && stories.length === 0 && (
          <section className="state-card">
            <h2>No stories yet</h2>
            <p>Add records to `/public/data/stories.json` to populate the rail.</p>
          </section>
        )}

        {status === 'ready' && stories.length > 0 && (
          <>
            <section aria-labelledby="story-rail-title">
              <div className="section-heading">
                <h2 id="story-rail-title">Latest moments</h2>
                <span>{stories.length} live</span>
              </div>

              <StoryPreviewRail
                activeIndex={activeIndex}
                onOpen={openAt}
                stories={stories}
              />
            </section>

            <section className="intro-card" aria-label="Feature notes">
              <p>
                Built for a narrow mobile viewport, with edge-safe controls, a
                loading state, and local assets so the experience runs without an
                external backend.
              </p>
            </section>
          </>
        )}
      </main>

      {isOpen && activeStory && (
        <StoryViewer
          currentIndex={activeIndex!}
          onClose={close}
          onNext={goNext}
          onPrevious={goPrevious}
          stories={stories}
        />
      )}
    </div>
  );
}

export default App;

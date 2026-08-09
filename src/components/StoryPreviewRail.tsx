import type { Story } from '../types/story';

type StoryPreviewRailProps = {
  stories: Story[];
  activeIndex: number | null;
  onOpen: (index: number) => void;
};

export function StoryPreviewRail({
  stories,
  activeIndex,
  onOpen,
}: StoryPreviewRailProps) {
  return (
    <ul className="story-rail" role="list">
      {stories.map((story, index) => {
        const isActive = activeIndex === index;

        return (
          <li className="story-rail__item" key={story.id}>
            <button
              aria-label={`Open ${story.username}'s story`}
              aria-pressed={isActive}
              className="story-card"
              onClick={() => onOpen(index)}
              type="button"
            >
              <span className={`avatar-ring${isActive ? ' avatar-ring--active' : ''}`}>
                <img
                  alt=""
                  className="avatar-image"
                  height="72"
                  loading="lazy"
                  src={story.avatarUrl}
                  width="72"
                />
              </span>
              <span className="story-card__label">{story.username}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

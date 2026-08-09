type StoryProgressProps = {
  total: number;
  activeIndex: number;
  progress: number;
};

export function StoryProgress({
  total,
  activeIndex,
  progress,
}: StoryProgressProps) {
  return (
    <div
      aria-label={`Story ${activeIndex + 1} of ${total}`}
      className="story-progress"
      role="img"
    >
      {Array.from({ length: total }).map((_, index) => {
        const fill = index < activeIndex ? 100 : index === activeIndex ? progress * 100 : 0;

        return (
          <span className="story-progress__track" key={index}>
            <span className="story-progress__fill" style={{ width: `${fill}%` }} />
          </span>
        );
      })}
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { DiligenceStepId, useScore } from '../contexts/ScoreContext';

interface ScrollCheckpointProps {
  stepId: DiligenceStepId;
}

/**
 * Lightweight IntersectionObserver sentinel that marks a diligence checkpoint
 * once the student scrolls through to this part of the lesson.
 */
export default function ScrollCheckpoint({ stepId }: ScrollCheckpointProps) {
  const { state, markDiligenceStep } = useScore();
  const ref = useRef<HTMLDivElement | null>(null);
  const alreadyDone = !!state.visitedSteps[stepId];

  useEffect(() => {
    if (alreadyDone) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      markDiligenceStep(stepId);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            markDiligenceStep(stepId);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [alreadyDone, stepId, markDiligenceStep]);

  return <div ref={ref} aria-hidden="true" className="h-px w-full pointer-events-none" />;
}

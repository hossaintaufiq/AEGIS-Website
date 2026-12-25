/**
 * Types a line letter by letter on each page load, in CSS only, so it does not wait for JavaScript.
 * Every letter is in the layout from the start, so nothing shifts.
 */
export function TypedLine({ text, delay = 0.35, step = 0.08 }: { text: string; delay?: number; step?: number }) {
  const words = text.split(" ");
  let n = 0;
  return (
    <span className="block text-accent">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((letter, l) => (
                <span key={l} className="type" style={{ animationDelay: `${(delay + n++ * step).toFixed(2)}s`, animationDuration: `${step}s` }}>{letter}</span>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    </span>
  );
}

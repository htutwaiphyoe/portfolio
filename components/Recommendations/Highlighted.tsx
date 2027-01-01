type HighlightedProps = {
  text: string;
  phrase: string;
};

/** Marks the phrase, when the text contains it. */
export default function Highlighted({ text, phrase }: HighlightedProps) {
  const [before, after] = text.split(phrase);
  if (after === undefined) return text;

  return (
    <>
      {before}
      <mark>{phrase}</mark>
      {after}
    </>
  );
}

import { Fragment } from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Renders *asterisk-wrapped* words as an italic serif accent.
 * The markup stays simple: plain text and <em> only.
 */
export function RichText({ text, className }: RichTextProps) {
  const parts = text.split('*');

  return (
    <span className={className}>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <em key={index} className="rich-accent">
            {part}
          </em>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </span>
  );
}

import { cn } from '../../lib/utils';
import { Typography } from '../Typography';
import type { FieldMessageData } from './get-field-message';

export interface FieldMessageProps {
  message: FieldMessageData;
  className?: string;
}

/**
 * The line under a field, in one place for every field that draws one —
 * `InputGroup` (and `Select`, `PasswordInput`, `SearchInput` on top of it) and
 * `TextArea`, which hangs it beside its counter. The tone is the only thing
 * that moves: an error is the feedback red at medium weight, a hint is
 * secondary ink at normal weight.
 */
export function FieldMessage({ message, className }: FieldMessageProps) {
  const isError = message.tone === 'error';

  return (
    <Typography
      id={message.id}
      variant="span"
      weight={isError ? 'medium' : 'normal'}
      textColor={isError ? 'destructive' : 'secondary'}
      className={cn('text-xs', className)}
    >
      {message.content}
    </Typography>
  );
}

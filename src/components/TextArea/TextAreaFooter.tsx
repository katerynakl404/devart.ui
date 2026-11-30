import { FieldMessage } from '../InputGroup/FieldMessage';
import type { FieldMessageData } from '../InputGroup/get-field-message';
import { TextAreaCount } from './TextAreaCount';

interface TextAreaFooterProps {
  message?: FieldMessageData;
  countId?: string;
  length: number;
  limit?: number;
  disabled?: boolean;
}

export const TextAreaFooter = ({
  message,
  countId,
  length,
  limit,
  disabled = false,
}: TextAreaFooterProps) => {
  if (!message && !countId) {
    return null;
  }

  return (
    <div className="flex items-start justify-between gap-4">
      {message && <FieldMessage message={message} className="min-w-0 flex-1" />}

      {countId && (
        <TextAreaCount
          id={countId}
          length={length}
          limit={limit}
          disabled={disabled}
        />
      )}
    </div>
  );
};

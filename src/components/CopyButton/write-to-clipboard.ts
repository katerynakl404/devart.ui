/**
 * Puts `text` on the clipboard, and says whether it got there.
 *
 * `navigator.clipboard` needs a secure context, which a page opened from the
 * filesystem is not — a prototype, or a built bundle someone double-clicked.
 * The deprecated command still works there, so a copy control keeps its
 * promise instead of silently doing nothing. Anything that throws, and a
 * command the browser refuses, come back as `false`: a control that reports
 * success it did not have is worse than one that reports nothing.
 */
export async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const field = document.createElement('textarea');
    field.value = text;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    const written = document.execCommand('copy');
    field.remove();
    return written;
  } catch {
    return false;
  }
}

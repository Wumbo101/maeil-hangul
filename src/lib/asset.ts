// The optional standalone build carries its own font, image and sound files.
export function asset(file: string) {
  const offline = (window as Window & { maeilFiles?: Record<string, string> }).maeilFiles
  return offline?.[file] ?? import.meta.env.BASE_URL + file
}

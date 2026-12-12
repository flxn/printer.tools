export function thumbnail(src: string) {
  if (!/\.(png|jpe?g|webp)$/i.test(src)) return src;
  return '/thumbs' + src.replace(/\.[^.]+$/, '.webp');
}

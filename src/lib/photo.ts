import type { ImageMetadata } from 'astro';
import { profile } from '../config/profile.ts';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/profile/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

/**
 * The profile photo named in profile.photo, or undefined when none is configured.
 * A configured name that does not exist fails the build instead of silently showing nothing.
 */
export function profilePhoto(): ImageMetadata | undefined {
  const name: string = profile.photo;
  if (!name) return undefined;
  const hit = Object.entries(files).find(([p]) => p.endsWith(`/${name}`));
  if (!hit) throw new Error(`profile.photo is "${name}" but src/assets/profile/${name} does not exist`);
  return hit[1].default;
}

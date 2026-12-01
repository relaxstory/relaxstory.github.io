// 主持人頭像：src/assets/hosts/<主持人代號>.(jpg|jpeg|png|webp)
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/hosts/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });

const byId = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  byId.set(path.split('/').pop()!.replace(/\.[^.]+$/, ''), mod.default);
}

export const avatarFor = (id: string): ImageMetadata | undefined => byId.get(id);

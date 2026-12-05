// 角色圖：src/assets/characters/<劇本 id>/<順序>.(jpg|jpeg|png|webp)
// 順序＝試算表 characters 分頁的 order 欄（1、2、3…）
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/characters/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });

const byKey = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const parts = path.split('/');
  const order = parts.pop()!.replace(/\.[^.]+$/, '');
  byKey.set(`${parts.pop()}/${order}`, mod.default);
}

export const characterImage = (scriptId: string, order: number): ImageMetadata | undefined => byKey.get(`${scriptId}/${order}`);

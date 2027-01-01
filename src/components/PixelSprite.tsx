import { InventoryArt, type InventoryIcon } from '@/components/starlight/InventoryArt';

type NavigationIcon = Extract<InventoryIcon, 'profile' | 'journal' | 'toolbox' | 'sketchbook' | 'letter' | 'document'>;

export function PixelSprite({ name, size = 28 }: { name: NavigationIcon; size?: number }) {
  return <InventoryArt icon={name} size={size} />;
}

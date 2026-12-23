import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../bytepacking/Packet';
import type { TextureRenderer } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Js5Archive } from './Js5Archive';

interface SpriteConfig {
    decode(packet: Packet): void;
    postDecode?(): void;
}

/** Sprite-backed types use separate caches for decoded definitions and uploaded textures. */
export abstract class SpriteConfigTypeList<T extends SpriteConfig> {
    readonly js5ResourceProvider: typeof Js5ResourceProvider;

    private readonly group: { groupId: number; priority: number };
    private readonly types: LRUCache<T>;
    private readonly textures: LRUCache<Texture2D>;

    protected constructor(
        resources: typeof Js5ResourceProvider,
        group: { groupId: number; priority: number },
        typeCapacity: number,
        textureCapacity: number
    ) {
        this.js5ResourceProvider = resources;
        this.group = group;
        this.types = new LRUCache<T>({ cacheSize: typeCapacity });
        this.textures = new LRUCache<Texture2D>({
            cacheSize: textureCapacity,
            cacheAddListener(texture) {
                texture.incRefCount();
            },
            cacheRemoveListener(texture) {
                texture.decRefCount();
            }
        });
    }

    protected abstract createType(id: number): T;

    list(id: number): T | null {
        const cached = this.types.find(id);
        if (cached !== null) {
            return cached;
        }
        const file = this.js5ResourceProvider.getFile(
            Js5Archive.JS5_CONFIG,
            this.group.groupId,
            id,
            Js5FetchPriority.SHARED,
            this.group.priority
        );
        if (file === null) {
            return null;
        }
        const type = this.createType(id);
        if (file !== undefined) {
            type.decode(file);
        }
        type.postDecode?.();
        this.types.put(type, 1, id);
        return type;
    }

    resetCache(): void {
        this.types.reset();
    }

    cleanCache(count: number): void {
        this.types.clean(count);
    }

    cacheTexture(texture: Texture2D, id: number): void {
        this.textures.put(texture, 1, id);
    }

    findCachedTexture(id: number): Texture2D | null {
        return this.textures.find(id);
    }

    loadTexture(renderer: TextureRenderer, id: number, clearPadding = false, rotation = 0, mirror = false): Texture2D | null {
        const cached = this.findCachedTexture(id);
        if (cached !== null) {
            return cached;
        }
        const file = this.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, id, 0, Js5FetchPriority.SHARED);
        if (file === null) {
            return null;
        }
        const sprite = RAWDecoder.loadSpriteGroup(file)[0];
        if (clearPadding) {
            sprite.clearPadding();
        }
        if (mirror) {
            sprite.member601();
        }
        for (let turn = 0; turn < rotation; turn++) {
            sprite.member602();
        }
        const rgba = sprite.getRGBA();
        const texture = new Texture2D(renderer, sprite.getWidth(), sprite.getHeight(), rgba, false);
        texture.uploadState();
        this.cacheTexture(texture, id);
        return texture;
    }
}

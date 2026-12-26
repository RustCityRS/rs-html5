import { CanvasCursor, createCursorSprite, type CursorSprite } from './CanvasCursor';

interface CursorConfig {
    getSpriteId(): number;

    getHotspotX(): number;

    getHotspotY(): number;
}

interface SpritePixels {
    readonly paddingLeft: number;
    readonly paddingRight: number;
    readonly paddingTop: number;
    readonly paddingBottom: number;

    getWidth(): number;

    getHeight(): number;

    getRGBA(): ArrayBuffer | Uint8Array;
}

/** The cache may still be fetching the config or its sprite. Retry pending
 * requests on the next frame and cache only completed decodes. */
export class GameCursor {
    private readonly sprites = new Map<number, CursorSprite | null>();
    private pointer?: CanvasCursor;
    private canvas?: HTMLCanvasElement;
    private current = -1;

    // Early clients have the JS5 cursor group but no CursorType in their config list.
    static decodeConfig(packet: { g1(): number; gSmart2or4null(): number }): CursorConfig | undefined {
        let spriteId = -1;
        let hotX = 0;
        let hotY = 0;
        while (true) {
            const selector = packet.g1();
            if (selector === 0) {
                return {
                    getSpriteId: () => spriteId,

                    getHotspotX: () => hotX,

                    getHotspotY: () => hotY
                };
            } else if (selector === 1) {
                spriteId = packet.gSmart2or4null();
            } else if (selector === 2) {
                hotX = packet.g1();
                hotY = packet.g1();
            } else {
                return undefined;
            }
        }
    }

    update(
        canvas: HTMLCanvasElement,
        id: number,
        config: (id: number) => CursorConfig | null | undefined,
        pixels: (id: number) => SpritePixels | null | undefined
    ): void {
        if (canvas !== this.canvas) {
            this.destroy();
            this.pointer = new CanvasCursor(canvas);
            this.canvas = canvas;
        }
        if (this.current === id) {
            return;
        }

        let sprite = this.sprites.get(id);
        if (id >= 0 && sprite === undefined) {
            const cursor = config(id);
            if (cursor === null) {
                return;
            }
            sprite = null;
            if (cursor && cursor.getSpriteId() >= 0) {
                try {
                    const data = pixels(cursor.getSpriteId());
                    if (data === null) {
                        return;
                    }
                    if (data) {
                        const width = data.getWidth();
                        const height = data.getHeight();
                        const right = data.paddingLeft + width + data.paddingRight - 1;
                        const bottom = data.paddingTop + height + data.paddingBottom - 1;
                        sprite = createCursorSprite(
                            data.getRGBA(),
                            width,
                            height,
                            Math.min(right, cursor.getHotspotX()) - data.paddingLeft,
                            Math.min(bottom, cursor.getHotspotY()) - data.paddingTop
                        );
                    }
                } catch {
                    // A corrupt sprite must not interrupt interface drawing.
                    sprite = null;
                }
            }
            this.sprites.set(id, sprite);
        }
        this.current = id;
        this.pointer?.set(sprite ?? null);
    }

    destroy(): void {
        this.pointer?.destroy();
        this.pointer = undefined;
        this.canvas = undefined;
        this.sprites.clear();
        this.current = -1;
    }
}

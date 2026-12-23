// 858 bootstrap.bsq (module 717)
import type { SpriteAtlasReference } from '../../../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';

type IconPosition = { x: number; y: number };

export class EntityIcon {
    private static readonly SIZE = 18;
    private static readonly SPACING = 2;

    readonly position: IconPosition;
    readonly graphic: number;

    private sprite?: SpriteAtlasReference;

    constructor({ position, graphic }: { position: IconPosition; graphic: number }) {
        this.position = position;
        this.graphic = graphic;
    }

    get member10003(): number {
        return EntityIcon.SIZE;
    }

    get member10004(): number {
        return EntityIcon.SPACING;
    }

    setPosition(x: number, y: number): void {
        this.position.x = x;
        this.position.y = y;
    }

    getPosition(): IconPosition {
        return this.position;
    }

    member10001(): boolean {
        this.sprite = RGBAImage.member1491(this.graphic);
        return this.sprite.isLoaded();
    }

    member10002(): SpriteAtlasReference | undefined {
        return this.sprite;
    }

    member10005(): boolean {
        const event = Mouse.member3530();
        const mouse = event !== undefined ? event.position : Mouse.member3529();
        const { x, y } = this.position;
        return mouse.x >= x && mouse.x <= x + EntityIcon.SIZE && mouse.y >= y && mouse.y <= y + EntityIcon.SIZE;
    }
}

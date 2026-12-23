// 858 bootstrap.vf (module 319)
import type { RT7Core } from '../RT7Core';
import type { DummyRT7Core } from '../DummyRT7Core';
import type { TextureManager } from '../materials/textures/TextureManager';

export interface GuiTexture {
    getTextureId?(): WebGLTexture;
    member561?(): HTMLCanvasElement;
    getWidth(): number;
    getHeight(): number;
}

type GuiQuad = [
    left: number,
    bottom: number,
    right: number,
    top: number,
    colour: number,
    u0: number,
    v0: number,
    u1: number,
    v1: number,
    texture: GuiTexture,
    opaque?: boolean
];
type RotatedQuad = [...quad: Required<GuiQuad>, angle: number, pivotX?: number, pivotY?: number];
type Rectangle = (x: number, y: number, width: number, height: number, colour: number, opaque?: boolean) => void;

export interface GuiRenderer<Core = typeof RT7Core | typeof DummyRT7Core> {
    member3782?: number;
    member3783?: number;
    member3784?: number;
    init(config: { rt7Core: Core; textureManager: typeof TextureManager }): void;
    member3766(): void;
    member3767: Rectangle;
    member3768(vertices: ArrayLike<number>, indices: ArrayLike<number>, colour: number, opaque?: boolean): void;
    member3769(x: number, y: number, radius: number, segments: number, colour: number, opaque?: boolean): void;
    member3770(vertices: ArrayLike<number>, indices: ArrayLike<number>, colour: number, texture?: GuiTexture, opaque?: boolean): void;
    member3594(
        x: number,
        y: number,
        width: number,
        height: number,
        colour: number,
        u0: number,
        v0: number,
        u1: number,
        v1: number,
        texture: GuiTexture,
        opaque?: boolean
    ): void;
    member3771(x: number, y: number, width: number, height: number, thickness: number, colour: number, opaque?: boolean): void;
    member3772: Rectangle;
    member3595: Rectangle;
    member3773(x0: number, y0: number, x1: number, y1: number, width: number, colour: number, opaque?: boolean): void;
    member3598(...quad: GuiQuad): void;
    member3774(...quad: GuiQuad): void;
    member3775(...quad: RotatedQuad): void;
    member3612(...quad: GuiQuad): void;
    member3613(...quad: RotatedQuad): void;
    member3776(
        position: ArrayLike<number>,
        width: number,
        height: number,
        projection: ArrayLike<number>,
        view: ArrayLike<number>,
        colour: number,
        u0: number,
        v0: number,
        u1: number,
        v1: number,
        texture: GuiTexture,
        opaque?: boolean,
        offsetX?: number,
        offsetY?: number
    ): void;
    member3777(
        start: ArrayLike<number>,
        end: ArrayLike<number>,
        width: number,
        projection: ArrayLike<number>,
        view: ArrayLike<number>,
        colour: number,
        opaque?: boolean
    ): void;
    member1630(reason?: number): void;
    member3778(mode: number, width?: number, height?: number): void;
}

export class GUIBase<Core> implements GuiRenderer<Core> {
    init() {
        throw new Error('1493 ');
    }

    member3766() {
        throw new Error('1494 ');
    }

    member3767() {
        throw new Error('1495 ');
    }

    member3768() {
        throw new Error('1496 ');
    }

    member3769() {
        throw new Error('1497 ');
    }

    member3770() {
        throw new Error('1498 ');
    }

    member3594() {
        throw new Error('1499 ');
    }

    member3771() {
        throw new Error('1500 ');
    }

    member3772() {
        throw new Error('1501 ');
    }

    member3595() {
        throw new Error('1502 ');
    }

    member3773() {
        throw new Error('1503 ');
    }

    member3598() {
        throw new Error('1504 ');
    }

    member3774() {
        throw new Error('1505 ');
    }

    member3775() {
        throw new Error('1506 ');
    }

    member3612() {
        throw new Error('1507 ');
    }

    member3613() {
        throw new Error('1508 ');
    }

    member3776() {
        throw new Error('1509 ');
    }

    member3777() {
        throw new Error('1510 ');
    }

    member1630() {
        throw new Error('1511 ');
    }

    member3778() {
        throw new Error('1512 ');
    }
}

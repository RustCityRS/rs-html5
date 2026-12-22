// 858 bootstrap.vf (module 319)
import type { RT7Core } from '../RT7Core';
import type { DummyRT7Core } from '../DummyRT7Core';
import type { TextureManager } from '../materials/textures/TextureManager';

interface GuiTexture {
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

interface GuiRenderer {
    member3782?: number;
    member3783?: number;
    member3784?: number;
    init(config: { rt7Core: typeof RT7Core | typeof DummyRT7Core; textureManager: typeof TextureManager }): void;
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

export function GUIBase() {
    const a = {} as GuiRenderer;
    a.init = function () {
        throw new Error('1493 ');
    };
    a.member3766 = function () {
        throw new Error('1494 ');
    };
    a.member3767 = function () {
        throw new Error('1495 ');
    };
    a.member3768 = function () {
        throw new Error('1496 ');
    };
    a.member3769 = function () {
        throw new Error('1497 ');
    };
    a.member3770 = function () {
        throw new Error('1498 ');
    };
    a.member3594 = function () {
        throw new Error('1499 ');
    };
    a.member3771 = function () {
        throw new Error('1500 ');
    };
    a.member3772 = function () {
        throw new Error('1501 ');
    };
    a.member3595 = function () {
        throw new Error('1502 ');
    };
    a.member3773 = function () {
        throw new Error('1503 ');
    };
    a.member3598 = function () {
        throw new Error('1504 ');
    };
    a.member3774 = function () {
        throw new Error('1505 ');
    };
    a.member3775 = function () {
        throw new Error('1506 ');
    };
    a.member3612 = function () {
        throw new Error('1507 ');
    };
    a.member3613 = function () {
        throw new Error('1508 ');
    };
    a.member3776 = function () {
        throw new Error('1509 ');
    };
    a.member3777 = function () {
        throw new Error('1510 ');
    };
    a.member1630 = function () {
        throw new Error('1511 ');
    };
    a.member3778 = function () {
        throw new Error('1512 ');
    };
    return a;
}

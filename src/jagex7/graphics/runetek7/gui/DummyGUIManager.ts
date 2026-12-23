// 858 bootstrap.vh (module 701)
import { GUIBase, type GuiRenderer, type GuiTexture } from './GUIBase';
import type { DummyRT7Core } from '../DummyRT7Core';

let renderer: typeof DummyRT7Core;
let suppressDrawing = false;

export const DummyGUIManager: GuiRenderer<typeof DummyRT7Core> = Object.assign(new GUIBase<typeof DummyRT7Core>(), {
    member3766() {
        suppressDrawing = !suppressDrawing;
    },

    init(config) {
        renderer = config.rt7Core;
    },

    member3767(x, y, width, height, colour) {
        if (suppressDrawing || !renderer.isClipped(x, y, x + width, y + height)) {
            return;
        }
        renderer.fillRect(x, y, width, height, colour);
    },

    member3594(x, y, width, height, colour, u0, v0, u1, v1, texture) {
        drawQuad(x, y, x + width, y + height, colour, u0, v0, u1, v1, texture);
    },

    member3771(x, y, width, height, thickness, colour) {
        width--;
        height--;
        DummyGUIManager.member3767(x, y, width, thickness, colour);
        DummyGUIManager.member3767(x, y + height, width + 1, thickness, colour);
        DummyGUIManager.member3767(x, y, thickness, height, colour);
        DummyGUIManager.member3767(x + width, y, thickness, height, colour);
    },

    member3772(x, y, width, height, colour) {
        DummyGUIManager.member3767(x, y, height, width, colour);
    },

    member3595(x, y, width, height, colour) {
        DummyGUIManager.member3767(x, y, width, height, colour);
    },

    member3598(left, bottom, right, top, colour, u0, v0, u1, v1, texture) {
        drawQuad(left, bottom, right, top, colour, u0, v0, u1, v1, texture);
    },

    member3774(left, bottom, right, top, colour, u0, v0, u1, v1, texture) {
        drawQuad(left, bottom, right, top, colour, u0, v0, u1, v1, texture);
    },

    member3612(left, bottom, right, top, colour, u0, v0, u1, v1, texture) {
        const width = texture.getWidth() * Math.abs(u1 - u0);
        const height = texture.getHeight() * Math.abs(v1 - v0);
        const columns = Math.ceil((right - left) / width);
        const rows = Math.ceil((top - bottom) / height);
        for (let column = 0; column < columns; column++) {
            for (let row = 0; row < rows; row++) {
                const x = left + column * width;
                const y = bottom + row * height;
                drawQuad(x, y, x + width, y + height, colour, u0, v0, u1, v1, texture);
            }
        }
    },

    member1630() {}
} satisfies Partial<GuiRenderer<typeof DummyRT7Core>>);

function drawQuad(
    left: number,
    bottom: number,
    right: number,
    top: number,
    colour: number,
    u0: number,
    v0: number,
    u1: number,
    v1: number,
    texture: GuiTexture | null
): void {
    if (texture === null) {
        DummyGUIManager.member3767(left, bottom, right - left, top - bottom, colour);
        return;
    }
    if (!renderer.isClipped(left, bottom, right, top)) {
        return;
    }
    const canvas = texture.member561();
    renderer.member9884(canvas, texture.getWidth(), texture.getHeight(), left, bottom, right, top, u0, v0, u1, v1);
}

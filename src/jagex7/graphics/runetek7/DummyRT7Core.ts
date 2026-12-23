// 858 bootstrap.bnc (module 702)
import type { NumericArray } from '../../glMatrix/NumericArray';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { TextureManager } from './materials/textures/TextureManager';
import { DummyGUIManager } from './gui/DummyGUIManager';

export class DummyRT7Core {
    static cliprectLeft = -1;
    static clipRectTop = -1;
    static clipRectRight = -1;
    static clipRectBottom = -1;
    static clipRectWidth = -1;
    static clipRectHeight = -1;
    static guiManager: typeof DummyGUIManager;

    static init(client: { canvasContainerElementID: string; canvasElementID: string; js5ResourceProvider: typeof Js5ResourceProvider }) {
        elementById = document.getElementById(client.canvasContainerElementID);
        const canvas = document.getElementById(client.canvasElementID);
        if (!(canvas instanceof HTMLCanvasElement)) {
            throw new TypeError('Expected a canvas for ' + client.canvasElementID);
        }
        i = canvas;
        i.width = elementById.offsetWidth;
        i.height = elementById.offsetHeight;
        a = i.getContext('2d');
        TextureManager.init({
            rt7Core: DummyRT7Core,
            js5ResourceProvider: client.js5ResourceProvider
        });
        DummyGUIManager.init({
            rt7Core: DummyRT7Core,
            textureManager: TextureManager
        });
        DummyRT7Core.guiManager = DummyGUIManager;
    }

    static resetPool() {}

    static mainLogic() {
        if (i.width !== elementById.offsetWidth) {
            i.width = elementById.offsetWidth;
        }
        if (i.height !== elementById.offsetHeight) {
            i.height = elementById.offsetHeight;
        }
    }

    static mainDraw() {
        TextureManager.mainDraw();
    }

    static member3825() {}

    static getCanvasWidth() {
        return i.width;
    }

    static getCanvasHeight() {
        return i.height;
    }

    static member9884(
        t: CanvasImageSource,
        I: number,
        y: number,
        G: number,
        J: number,
        E: number,
        z: number,
        x: number,
        v: number,
        u: number,
        r: number
    ) {
        v = 1 - v;
        r = 1 - r;
        DummyRT7Core.getClipping(e);
        if (e[0] !== -1) {
            const F = E - G;
            const C = z - J;
            const s = u - x;
            const n = r - v;
            if (G < e[0]) {
                x += ((e[0] - G) / F) * s;
                G = e[0];
            }
            if (J < e[1]) {
                r -= ((e[1] - J) / C) * n;
                J = e[1];
            }
            if (E > e[2]) {
                u -= ((E - e[2]) / F) * s;
                E = e[2];
            }
            if (z > e[3]) {
                v += ((z - e[3]) / C) * n;
                z = e[3];
            }
        }
        const o = Math.floor(I * x);
        const A = Math.floor(y * v);
        const D = Math.floor(I * u);
        const B = Math.floor(y * r);
        const k = D - o;
        const q = B - A;
        if (k === 0 || q === 0) {
            return;
        }
        const L = (E - G) / k;
        const K = (z - J) / q;
        a.save();
        let H = 1;
        let m = G;
        if (L < 0) {
            H = -1;
            m = -E;
        }
        let M = -1;
        let N = -z;
        if (K < 0) {
            M = 1;
            N = J;
        }
        a.scale(H, M);
        a.drawImage(t, o, A, k, q, m, N, k * L, q * K);
        a.restore();
    }

    static fillRect(q: number, m: number, n: number, k: number, o: number) {
        DummyRT7Core.getClipping(e);
        if (e[0] !== -1) {
            if (q < e[0]) {
                n -= e[0] - q;
                q = e[0];
            }
            if (m < e[1]) {
                k -= e[1] - m;
                m = e[1];
            }
            if (q + n > e[2]) {
                n = e[2] - q;
            }
            if (m + k > e[3]) {
                k = e[3] - m;
            }
        }
        if (n <= 0 || k <= 0) {
            return;
        }
        a.save();
        a.fillStyle = 'rgba( ' + ((o >> 24) & 255) + ', ' + ((o >> 16) & 255) + ', ' + ((o >> 8) & 255) + ', ' + (o & 255) / 255 + ' )';
        a.fillRect(q, m, n, k);
        a.restore();
    }

    static member562(width: number, height: number, u: ArrayBuffer) {
        const q = document.createElement('canvas');
        q.width = width;
        q.height = height;
        const context = q.getContext('2d');
        const k = context.createImageData(width, height);
        const t = new Uint32Array(u);
        const s = new Uint32Array(k.data.buffer);
        for (let r = 0; r < height; r++) {
            for (let o = 0; o < width; o++) {
                s[(height - r - 1) * width + o] = t[r * width + o];
            }
        }
        context.putImageData(k, 0, 0);
        return q;
    }

    static setClipping(m: number, k: number, o: number, n: number) {
        b(m, k, o, n, true);
    }

    static setSubClipping(m: number, k: number, o: number, n: number) {
        b(m, k, o, n, false);
    }

    static getClipping(k: NumericArray) {
        k[0] = DummyRT7Core.cliprectLeft;
        k[1] = DummyRT7Core.clipRectTop;
        k[2] = DummyRT7Core.clipRectRight;
        k[3] = DummyRT7Core.clipRectBottom;
    }

    static getClippingAspectRatio() {
        return DummyRT7Core.clipRectWidth / DummyRT7Core.clipRectHeight;
    }

    static pushClipping() {
        d.push([DummyRT7Core.cliprectLeft, DummyRT7Core.clipRectTop, DummyRT7Core.clipRectWidth, DummyRT7Core.clipRectHeight]);
    }

    static popClipping() {
        const k = d.pop();
        b(k[0], k[1], k[2], k[3], true);
    }

    static pushViewportClipping() {
        DummyRT7Core.pushClipping();
    }

    static popViewportClipping() {
        DummyRT7Core.popClipping();
    }

    static isClipped(o: number, k: number, m: number, n: number) {
        if (DummyRT7Core.cliprectLeft === -1) {
            return true;
        }
        if (
            o > DummyRT7Core.clipRectRight ||
            m < DummyRT7Core.cliprectLeft ||
            k > DummyRT7Core.clipRectBottom ||
            n < DummyRT7Core.clipRectTop
        ) {
            return false;
        }
        return true;
    }

    static pushDebugEvent(k: string) {
        g.push(k);
    }

    static clearDebugEvents() {
        g.length = 0;
    }

    static getDebugEvents() {
        return g;
    }

    static member3803() {
        return false;
    }

    static getOESVaoExt(): undefined {
        return undefined;
    }

    static isElementIndexUintSupported() {
        return false;
    }

    static isTextureFloatSupported() {
        return false;
    }

    static isColourBufferFloatSupported() {
        return false;
    }

    static isDepthTextureSupported() {
        return false;
    }

    static getTextureAnistropicFilter() {
        return false;
    }

    static member567(): never {
        throw new Error('1442 ');
    }

    static getMaxAnistropy(): never {
        throw new Error('1443 ');
    }

    static getMaxAnisotropy(): never {
        throw new Error('1444 ');
    }

    static member3806(): never {
        throw new Error('1445 ');
    }

    static member564() {
        return false;
    }

    static member3807() {}

    static member566(): undefined {
        return undefined;
    }

    static member3808() {
        return false;
    }

    static member3809(): never {
        throw new Error('1446 ');
    }

    static member3810(): never {
        throw new Error('1447 ');
    }

    static checkContextLost() {}

    static getMaxTextureSize() {
        return 0;
    }

    static isWireframe() {
        return false;
    }

    static setWireframe(): never {
        throw new Error('1448 ');
    }

    static getBlendState() {
        return false;
    }

    static setBlendState(): never {
        throw new Error('1449 ');
    }

    static disableDepth() {}

    static enableDepth() {}

    static enableDepthTest(): never {
        throw new Error('1450 ');
    }

    static enableDepthMask(): never {
        throw new Error('1451 ');
    }

    static disableDepthTest(): never {
        throw new Error('1452 ');
    }

    static disableDepthMask(): never {
        throw new Error('1453 ');
    }

    static getDepthMask() {
        return false;
    }

    static setDepthMask(): never {
        throw new Error('1454 ');
    }

    static enableScissorTest() {}

    static disableScissorTest() {}

    static setViewport() {}

    static pushViewport(): never {
        throw new Error('1455 ');
    }

    static popViewport(): never {
        throw new Error('1456 ');
    }

    static getViewportAspectRatio(): never {
        throw new Error('1457 ');
    }

    static getViewportSize(): never {
        throw new Error('1458 ');
    }

    static createTexture(): never {
        throw new Error('1459 ');
    }

    static member3221(): never {
        throw new Error('1460 ');
    }

    static blitTextureToFramebuffer(): never {
        throw new Error('1461 ');
    }

    static bindOnscreenFramebuffer(): never {
        throw new Error('1462 ');
    }

    static bindTexture(): never {
        throw new Error('1463 ');
    }

    static member587(): never {
        throw new Error('1464 ');
    }

    static member2127(): never {
        throw new Error('1465 ');
    }

    static member3834(): never {
        throw new Error('1466 ');
    }

    static member468(): never {
        throw new Error('1467 ');
    }

    static member3835(): never {
        throw new Error('1468 ');
    }

    static incrementTexBindsCount(): never {
        throw new Error('1469 ');
    }

    static getTexBindsCount(): never {
        throw new Error('1470 ');
    }

    static incrementActiveBatchesCount(): never {
        throw new Error('1471 ');
    }

    static getActiveBatchesCount(): never {
        throw new Error('1472 ');
    }

    static incrementTotalBatchesCount(): never {
        throw new Error('1473 ');
    }

    static getTotalBatchesCount(): never {
        throw new Error('1474 ');
    }

    static incrementTrianglesCount(): never {
        throw new Error('1475 ');
    }

    static getTrianglesCount(): never {
        throw new Error('1476 ');
    }

    static member3421(): never {
        throw new Error('1477 ');
    }

    static member2062(): never {
        throw new Error('1478 ');
    }

    static member3422(): never {
        throw new Error('1479 ');
    }

    static member3840(): never {
        throw new Error('1480 ');
    }

    static member3419(): never {
        throw new Error('1481 ');
    }

    static member3841(): never {
        throw new Error('1482 ');
    }

    static member3418(): never {
        throw new Error('1483 ');
    }

    static member3842(): never {
        throw new Error('1484 ');
    }

    static member3420(): never {
        throw new Error('1485 ');
    }

    static getParticleEmitters(): never {
        throw new Error('1486 ');
    }

    static member2046(): never {
        throw new Error('1487 ');
    }

    static incrementEnabledVAttAttrCount(): never {
        throw new Error('1488 ');
    }

    static incrementDisabledVAttAttrCount(): never {
        throw new Error('1489 ');
    }

    static getEnabledVAttArrCount(): never {
        throw new Error('1490 ');
    }

    static getDisabledVAttArrCount(): never {
        throw new Error('1491 ');
    }
}
const e = new Float32Array(4);
let elementById: HTMLElement;
let i: HTMLCanvasElement;
let a: CanvasRenderingContext2D;

const d: [number, number, number, number][] = [];

function b(m: number, k: number, q: number, n: number, o: boolean) {
    if (
        o ||
        m !== DummyRT7Core.cliprectLeft ||
        k !== DummyRT7Core.clipRectTop ||
        q !== DummyRT7Core.clipRectWidth ||
        n !== DummyRT7Core.clipRectHeight
    ) {
        if (o || DummyRT7Core.cliprectLeft === -1) {
            DummyRT7Core.cliprectLeft = m;
            DummyRT7Core.clipRectTop = k;
            DummyRT7Core.clipRectRight = m + q;
            DummyRT7Core.clipRectBottom = k + n;
        } else {
            DummyRT7Core.cliprectLeft = Math.max(DummyRT7Core.cliprectLeft, m);
            DummyRT7Core.clipRectTop = Math.max(DummyRT7Core.clipRectTop, k);
            DummyRT7Core.clipRectRight = Math.min(DummyRT7Core.clipRectRight, m + q);
            DummyRT7Core.clipRectBottom = Math.min(DummyRT7Core.clipRectBottom, k + n);
        }
        DummyRT7Core.clipRectWidth = DummyRT7Core.clipRectRight - DummyRT7Core.cliprectLeft;
        DummyRT7Core.clipRectHeight = DummyRT7Core.clipRectBottom - DummyRT7Core.clipRectTop;
    }
}
const g: string[] = [];

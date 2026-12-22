// 858 bootstrap.je (module 312)
import { CreateSphere } from '../../../graphics/graphicutils/createprimitive/CreateSphere';
import { CreateCylinder } from '../../../graphics/graphicutils/createprimitive/CreateCylinder';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { FXAAEffect } from '../../../graphics/postprocess/effects/FXAAEffect';
import { BloomEffect } from '../../../graphics/postprocess/effects/BloomEffect';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { ViewCamera } from '../../../graphics/view/ViewCamera';
import { mat3 } from '../../../glMatrix/mat3';
import { MessageBox } from '../load/MessageBox';
const h = true;
const t = 500;
const n = true;
const k = false;
export class GraphicsAutoSetup {
    declare static member3736: number;
    declare static member3737: number;
    declare static member3738: number;
    declare static FXAA: number;
    declare static member502: number;
    declare static member3739: number;
    declare static member3740: number;
    declare static member3742: typeof e;
    declare static member3743: typeof c;
    declare static getProfileResult: typeof D;
    declare static mainDraw: typeof B;
    static isProfiling() {
        return o;
    }
    static init(I) {
        if (renderer !== undefined) {
            return;
        }
        renderer = I;
        a = renderer.createTexture(1024, 1024, true, true, false);
        a.incRefCount();
        y = renderer.createTexture(1024, 1024, true, true, false);
        y.incRefCount();
        const H = 64000;
        let G = 0.5 * (Math.sqrt(2 * H + 1) + 1);
        const J = CreateSphere({
            member3735: Math.ceil(G),
            rgba: 4278190335
        });
        G = (H - 1) / 2;
        const F = CreateCylinder({
            member3735: Math.ceil(G),
            rgba: 16711935
        });
        i = new ModelRT7(undefined, J.member2008(), renderer);
        i.incRefCount();
        modelRT7 = new ModelRT7(undefined, F.member2008(), renderer);
        modelRT7.incRefCount();
        q = FXAAEffect({
            rt7Core: renderer
        });
        u = BloomEffect({
            rt7Core: renderer
        });
    }
    static member3744() {
        b = 0;
        r = 0;
        o = true;
        fps = GameShell.getFPS();
        maxTextureSize = renderer.getMaxTextureSize();
    }
    static destroy() {
        a.decRefCount();
        a = undefined;
        y.decRefCount();
        y = undefined;
        renderer = undefined;
        i.decRefCount();
        i = undefined;
        modelRT7.decRefCount();
        modelRT7 = undefined;
        q = undefined;
        u = undefined;
    }
}
GraphicsAutoSetup.member3736 = 0;
GraphicsAutoSetup.member3737 = 1;
GraphicsAutoSetup.member3738 = 2;
GraphicsAutoSetup.FXAA = 3;
GraphicsAutoSetup.member502 = 4;
GraphicsAutoSetup.member3739 = -1;
GraphicsAutoSetup.member3740 = -2;
var renderer;
var o = false;
var a = null;
var y;
var modelRT7;
var i;
let q;
let u;
let b;
let r;
let E;
let maxTextureSize;
const e = function () {
    return maxTextureSize;
};
GraphicsAutoSetup.member3742 = e;
let fps;
const c = function () {
    return fps;
};
GraphicsAutoSetup.member3743 = c;
const j = Array();
const g = function () {
    o = false;
    GraphicsAutoSetup.destroy();
};
const D = function (F) {
    if (F === GraphicsAutoSetup.member3739) {
        return c();
    }
    if (F === GraphicsAutoSetup.member3740) {
        return e();
    }
    let G = j[F].member3745;
    if (G === undefined) {
        G = 0;
    }
    return G;
};
GraphicsAutoSetup.getProfileResult = D;
const C = function () {
    return renderer.isColourBufferFloatSupported();
};
const B = function () {
    const F = Date.now();
    if (r === 1) {
        GameShell.member3556(F);
        E = F;
    } else if (r > 2 && F - E > t) {
        GameShell.member3556(F);
        j[b].member3745 = GameShell.getFPS();
        if (b === GraphicsAutoSetup.member3736 || j[b].member3745 <= j[GraphicsAutoSetup.member3736].member3745) {
            b++;
            r = 0;
            if (b === GraphicsAutoSetup.member502 && C() === false) {
                j[b].member3745 = 0;
                b++;
            }
            if (b === j.length) {
                g();
                return;
            }
        } else {
            b = 0;
            r = 0;
        }
    }
    renderer.bindOnscreenFramebuffer(a);
    renderer.setViewport(0, 0, renderer.getCanvasWidth(), renderer.getCanvasHeight());
    renderer.setClipping(0, 0, renderer.getCanvasWidth(), renderer.getCanvasHeight());
    renderer.gl.clearColor(1, 0, 1, 1);
    renderer.gl.clear(renderer.gl.COLOR_BUFFER_BIT | renderer.gl.DEPTH_BUFFER_BIT);
    EffectManager.member1267(EffectManager.member1265());
    if (j[b].member3748()) {
        r++;
    }
    renderer.bindOnscreenFramebuffer(null);
    renderer.setViewport(0, 0, renderer.getCanvasWidth(), renderer.getCanvasHeight());
    renderer.setClipping(0, 0, renderer.getCanvasWidth(), renderer.getCanvasHeight());
    renderer.enableDepth();
};
GraphicsAutoSetup.mainDraw = B;
j[GraphicsAutoSetup.member3736] = {
    name: '',
    member3748: function () {
        return true;
    }
};
const d = false;
j[GraphicsAutoSetup.member3737] = {
    name: '',
    member3748: function () {
        const Q = 10;
        const S = 10;
        const K = 10;
        const O = 512;
        const J = 1,
            P = 2000;
        const viewTransforms = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
        if (d === false) {
            mat4.member356(
                renderer.getCanvasWidth() / 2,
                renderer.getCanvasHeight() / 2,
                O,
                O,
                J,
                P,
                renderer.getCanvasWidth(),
                renderer.getCanvasHeight(),
                viewTransforms.projectionMatrix
            );
        } else {
            mat4.member357(
                renderer.getCanvasWidth() / 2,
                renderer.getCanvasHeight() / 2,
                O / K,
                O / K,
                J,
                P,
                renderer.getCanvasWidth(),
                renderer.getCanvasHeight(),
                1,
                viewTransforms.projectionMatrix
            );
        }
        const R = ViewCamera();
        R.getViewMatrix(viewTransforms.viewMatrix);
        R.member3620(viewTransforms.member3435);
        const F = mat4.identity();
        const I = mat4.create();
        const G = mat3.identity();
        renderer.member3611.member1630();
        renderer.disableDepth();
        const N = vec3.create();
        for (let M = 0; M < 256; M++) {
            N[0] = Q / 2 - Math.random() * Q;
            N[1] = S / 2 - Math.random() * S;
            N[2] = K;
            mat4.translate(F, N, I);
            var H;
            if (M % 2) {
                H = modelRT7.member1630(0, viewTransforms, I, G, undefined, true);
            } else {
                H = i.member1630(0, viewTransforms, I, G, undefined, true);
            }
            if (!H) {
                return false;
            }
        }
        renderer.enableDepth();
        return true;
    }
};
j[GraphicsAutoSetup.member3738] = {
    name: '',
    member3748: function () {
        for (let H = 0; H < 128; H++) {
            const I = Math.random() * renderer.getCanvasWidth();
            const G = Math.random() * renderer.getCanvasHeight();
            const F = Math.random() * (renderer.getCanvasWidth() - I);
            const J = Math.random() * (renderer.getCanvasHeight() - G);
            MessageBox.member3614(F, J, I, G);
        }
        renderer.member3611.member1630();
        return true;
    }
};
const s = function (K, I) {
    renderer.bindOnscreenFramebuffer(y);
    renderer.gl.clear(renderer.gl.COLOR_BUFFER_BIT | renderer.gl.DEPTH_BUFFER_BIT);
    const J = Math.random() * renderer.getCanvasWidth();
    const H = Math.random() * renderer.getCanvasHeight();
    const G = Math.random() * (renderer.getCanvasWidth() - J);
    const L = Math.random() * (renderer.getCanvasHeight() - H);
    MessageBox.member3614(G, L, J, H);
    renderer.member3611.member1630();
    for (let F = 0; F != I; ++F) {
        K.perform(y.getColorTexture(), a);
    }
    renderer.bindOnscreenFramebuffer(a);
};
j[GraphicsAutoSetup.FXAA] = {
    name: '',
    member3748: function () {
        s(q, 48);
        return true;
    }
};
j[GraphicsAutoSetup.member502] = {
    name: '',
    member3748: function () {
        s(u, 16);
        return true;
    }
};

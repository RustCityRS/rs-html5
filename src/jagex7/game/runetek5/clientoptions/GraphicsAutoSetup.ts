// 858 bootstrap.je (module 312)
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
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

const t = 500;

export class GraphicsAutoSetup {
    static member3736: number;
    static member3737: number;
    static member3738: number;
    static FXAA: number;
    static member502: number;
    static member3739: number;
    static member3740: number;

    static member3742() {
        return maxTextureSize;
    }

    static member3743() {
        return fps;
    }

    static getProfileResult(F: number) {
        if (F === GraphicsAutoSetup.member3739) {
            return GraphicsAutoSetup.member3743();
        }
        if (F === GraphicsAutoSetup.member3740) {
            return GraphicsAutoSetup.member3742();
        }
        return profiles[F].fps ?? 0;
    }

    static mainDraw() {
        const F = Date.now();
        if (r === 1) {
            GameShell.member3556(F);
            E = F;
        } else if (r > 2 && F - E > t) {
            GameShell.member3556(F);
            profiles[b].fps = GameShell.getFPS();
            if (b === GraphicsAutoSetup.member3736 || profiles[b].fps <= profiles[GraphicsAutoSetup.member3736].fps) {
                b++;
                r = 0;
                if (b === GraphicsAutoSetup.member502 && C() === false) {
                    profiles[b].fps = 0;
                    b++;
                }
                if (b === profiles.length) {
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
        if (profiles[b].prepare()) {
            r++;
        }
        renderer.bindOnscreenFramebuffer(null);
        renderer.setViewport(0, 0, renderer.getCanvasWidth(), renderer.getCanvasHeight());
        renderer.setClipping(0, 0, renderer.getCanvasWidth(), renderer.getCanvasHeight());
        renderer.enableDepth();
    }

    static isProfiling() {
        return o;
    }

    static init(I: typeof RT7Core) {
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
        const J = new CreateSphere({
            member3735: Math.ceil(G),
            rgba: 4278190335
        });
        G = (H - 1) / 2;
        const F = new CreateCylinder({
            member3735: Math.ceil(G),
            rgba: 16711935
        });
        i = new ModelRT7(undefined, J.getModel(), renderer);
        i.incRefCount();
        modelRT7 = new ModelRT7(undefined, F.getModel(), renderer);
        modelRT7.incRefCount();
        q = new FXAAEffect({
            rt7Core: renderer
        });
        u = new BloomEffect({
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
let renderer: typeof RT7Core | undefined;
let o = false;
let a: Framebuffer | null | undefined = null;
let y: Framebuffer | undefined;
let modelRT7: ModelRT7 | undefined;
let i: ModelRT7 | undefined;
let q: FXAAEffect | undefined;
let u: BloomEffect | undefined;
let b: number;
let r: number;
let E: number;
let maxTextureSize: number;

let fps: number;

interface GraphicsProfile {
    name: string;
    fps?: number;
    prepare(): boolean;
}

const profiles: GraphicsProfile[] = [];

function g() {
    o = false;
    GraphicsAutoSetup.destroy();
}

function C() {
    return renderer.isColourBufferFloatSupported();
}

profiles[GraphicsAutoSetup.member3736] = {
    name: '',
    prepare() {
        return true;
    }
};
const d = false;
profiles[GraphicsAutoSetup.member3737] = {
    name: '',
    prepare() {
        let H: number | boolean | undefined;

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
        const R = new ViewCamera();
        R.getViewMatrix(viewTransforms.viewMatrix);
        R.getViewDirection(viewTransforms.member3435);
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

            if (M % 2) {
                H = modelRT7.member1630(0, viewTransforms, I, G, undefined, true, undefined);
            } else {
                H = i.member1630(0, viewTransforms, I, G, undefined, true, undefined);
            }
            if (!H) {
                return false;
            }
        }
        renderer.enableDepth();
        return true;
    }
};
profiles[GraphicsAutoSetup.member3738] = {
    name: '',
    prepare() {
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
function s(K: FXAAEffect | BloomEffect, I: number) {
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
}
profiles[GraphicsAutoSetup.FXAA] = {
    name: '',
    prepare() {
        s(q, 48);
        return true;
    }
};
profiles[GraphicsAutoSetup.member502] = {
    name: '',
    prepare() {
        s(u, 16);
        return true;
    }
};

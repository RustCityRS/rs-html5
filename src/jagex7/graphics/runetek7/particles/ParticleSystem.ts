// 858 bootstrap.tj (module 273)
import type { Material } from '../materials/Material';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { ModelParticleSource } from '../model/particles/ModelParticleSource';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import type { PointLightList } from '../lighting/PointLightList';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { RT7Core } from '../RT7Core';
import { ParticleManager } from './ParticleManager';
import { EffectList } from '../effects/EffectList';
import { IndexedList } from '../../../datastructure/IndexedList';
import { DrawCommand } from '../renderer/DrawCommand';
import { EffectManager } from '../effects/EffectManager';
import { EffectId } from '../effects/EffectId';
import { RenderPassType } from '../constants/RenderPassType';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';
import { EffectType } from '../effects/EffectType';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { MaterialManager } from '../materials/MaterialManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ParticleEmitter } from './ParticleEmitter';

const m = new Array<Material>(100);
let v = 0;
const e = 8192;
const g = 256;
const i = new Uint16Array(e * (g + 1));
let h = 0;
let o = Number.MAX_VALUE,
    n = -Number.MAX_VALUE;
const k = Math.max(ParticleManager.member2045 / 16, 256);
const a = 2 * Math.PI;
let j = 0;
j += 3 * 4;
j += 4 * 1;
j += 4 * 4;
j += 2 * 1;
j += 2 * 1;
let r: WebGLBuffer | -1 = -1;
let t: ArrayBuffer | null = null;
let u: Float32Array | null = null;
let x: Uint8Array | null = null;
let y: WebGLBuffer | -1 = -1;
const s = new EffectList();
const q = Math.sqrt(2);

export class ParticleSystem {
    readonly rt7Core: typeof RT7Core;

    member3401: boolean = false;
    textureAtlasesInfo: TextureAtlasesInfo | undefined;

    readonly member3402: IndexedList<ParticleEmitter>;

    member3403: number = 0;

    constructor(options: { rt7Core: typeof RT7Core }) {
        this.rt7Core = options.rt7Core;
        this.member3402 = new IndexedList<ParticleEmitter>();
        ParticleManager.member2057(this);
        this.member3404();
    }

    member3404() {
        if (t !== null) {
            return;
        }
        r = this.rt7Core.gl.createBuffer();
        t = new ArrayBuffer(k * 4 * j);
        u = new Float32Array(t);
        x = new Uint8Array(t);
        y = this.rt7Core.gl.createBuffer();
        let B = new ArrayBuffer(k * 6 * 2);
        let A = new Uint16Array(B);
        for (let z = 0; z < k; z++) {
            A[z * 6 + 0] = z * 4 + 0;
            A[z * 6 + 1] = z * 4 + 1;
            A[z * 6 + 2] = z * 4 + 2;
            A[z * 6 + 3] = z * 4 + 0;
            A[z * 6 + 4] = z * 4 + 2;
            A[z * 6 + 5] = z * 4 + 3;
            this.rt7Core.gl.bindBuffer(this.rt7Core.gl.ELEMENT_ARRAY_BUFFER, y);
            this.rt7Core.gl.bufferData(this.rt7Core.gl.ELEMENT_ARRAY_BUFFER, B, this.rt7Core.gl.STATIC_DRAW);
        }
        B = undefined;
        A = undefined;
    }

    member2039() {
        return this.member3402.getSize();
    }

    member2062() {
        return this.member3403;
    }

    destroy() {
        ParticleManager.member2058(this);
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        for (let z = this.member3402.getFirst(); z !== undefined; z = this.member3402.getNext()) {
            z.destroy();
        }
    }

    mainLogic() {
        this.member3403 = 0;
        for (let A = this.member3402.getFirst(); A !== undefined; A = this.member3402.getNext()) {
            if (A.member3373) {
                for (let z = 0; z < A.member2030().getPrewarmSteps(); z++) {
                    A.mainLogic(true);
                }
                A.member3373 = false;
            }
        }
        for (let A = this.member3402.getFirst(); A !== undefined; A = this.member3402.getNext()) {
            const B = A.mainLogic(false);
            if (B) {
                this.member3402.remove();
                A.destroy();
            } else {
                this.member3403 += A.getParticlesValue().getSize();
            }
        }
    }

    gatherDrawCommands(D: DrawableQueueManager, B: ViewTransforms, _flags?: number) {
        if (!this.member3408(B)) {
            return;
        }
        const effectState = EffectManager.getEffectState();
        const A = effectState.member522(EffectId.member117);
        let C = undefined;
        if (A) {
            C = this.member3409();
        } else {
            C = this.member3410();
        }
        if (C === undefined) {
            return;
        }
        if (D.isDrawGathering(D.drawRenderPassType)) {
            this.member1628(D, D.drawRenderPassType, B, C);
        }
        if (D.drawRenderPassType !== RenderPassType.member117 && D.isDrawGathering(RenderPassType.member117)) {
            C = this.member3409();
            if (C !== undefined) {
                this.member1628(D, RenderPassType.member117, B, C);
            }
        }
    }

    member1628(F: DrawableQueueManager, D: number, E: ViewTransforms, z: GLProgram) {
        const B = DrawCommandPool.allocate(DrawCommandType.member2841, c);
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const C = effect.member987();
        B.shaderTypeID = z.getID();
        B.drawEyeDepth = F.drawEyeDepth;
        B.member865 = F.member1939();
        B.member3405 = this;
        B.rt7Core = this.rt7Core;
        B.pointLightEffect = effect;
        B.member3406 = C;
        B.member441 = E;
        B.member3407 = z;
        F.append2(D, B);
    }

    member3408(z: ViewTransforms) {
        if (this.member3401) {
            this.member3411();
            this.member3401 = false;
        }
        return true;
    }

    member3412(z: Float32Array) {
        o = Number.MAX_VALUE;
        n = -Number.MAX_VALUE;
        this.member3413(z);
        if (o === Number.MAX_VALUE) {
            return false;
        }
        this.member3414();
        return true;
    }

    member3409() {
        EffectManager.getEffectState();
        s.reset();
        s.enable(EffectType.member117);
        if (this.textureAtlasesInfo !== undefined) {
            s.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                s.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        const shader = ShaderManager.getShader(ShaderType.member392.id, s);
        const effectList = shader.getEffectList();
        if (s.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) && effectList.isDisabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            return undefined;
        }
        return shader;
    }

    member3410() {
        const effectState = EffectManager.getEffectState();
        s.reset();
        if (this.textureAtlasesInfo !== undefined) {
            s.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                s.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (effectState.isEffectEnabled(EffectId.member500)) {
            s.enable(EffectType.DISTANCE_FOG);
        }
        const shader = ShaderManager.getShader(ShaderType.member392.id, s);
        const effectList = shader.getEffectList();
        if (s.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) && effectList.isDisabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            return undefined;
        }
        return shader;
    }

    mainDraw(B: ViewTransforms) {
        if (!this.member3408(B)) {
            return;
        }
        const effectState = EffectManager.getEffectState();
        const A = effectState.member522(EffectId.member117);
        let C = undefined;
        if (A) {
            C = this.member3409();
        } else {
            C = this.member3410();
        }
        if (C === undefined) {
            return;
        }
        this.member1618(B, C);
    }

    member3415() {
        this.rt7Core.setBlendState(true);
        this.rt7Core.disableDepthMask();
    }

    member3416() {
        this.rt7Core.enableDepthMask();
    }

    member1618(R: ViewTransforms, L: GLProgram) {
        if (!this.member3412(R.viewMatrix)) {
            return;
        }
        this.member3415();
        ShaderManager.bindShader(L, true);
        const effectList = L.getEffectList();
        if (effectList.isEnabled(EffectType.TEXTURE_ATLAS)) {
            TextureAtlasManager.bindTextureAtlases(this.textureAtlasesInfo, L);
        }
        if (effectList.isEnabled(EffectType.DISTANCE_FOG)) {
            const effectState = EffectManager.getEffectState();
            effectState.member1026(EffectId.member500, L);
        }
        R.member1631(L);
        let D = 0;
        let G = 0;
        for (let I = h - 1; I >= 0; I--) {
            const J = i[I * (g + 1)];
            for (let M = 0; M < J; M++) {
                const N = ParticleManager.member2059(i[I * (g + 1) + 1 + M]);
                const position = N.position;
                const E = N.size;
                const z = N.rgba;
                const S = N.member2015;
                const P = N.member2019;
                const C = E * q;
                for (let F = 0; F < 4; F++) {
                    let A = (D * 4 + F) * j;
                    let H = A / 4;
                    u[H++] = position[0];
                    u[H++] = position[1];
                    u[H++] = position[2];
                    u[H++] = C;
                    u[H++] = C;
                    u[H++] = S.member3387();
                    u[H++] = S.member3388();
                    A += 28;
                    x[A++] = (z >> 24) & 255;
                    x[A++] = (z >> 16) & 255;
                    x[A++] = (z >> 8) & 255;
                    x[A++] = z & 255;
                    x[A++] = S.member3389() ? 1 : 0;
                    let B = (P * 256) / a;
                    if (F === 0) {
                        B = (B + 160) % 256;
                    } else if (F === 1) {
                        B = (B + 224) % 256;
                    } else if (F === 2) {
                        B = (B + 32) % 256;
                    } else if (F === 3) {
                        B = (B + 96) % 256;
                    }
                    x[A++] = B;
                    if (F === 0 || F === 3) {
                        x[A++] = 0;
                    } else {
                        x[A++] = 1;
                    }
                    if (F === 0 || F === 1) {
                        x[A++] = 0;
                    } else {
                        x[A++] = 1;
                    }
                }
                D++;
                if (D === k) {
                    this.member3417(L, D, R);
                    G += D;
                    D = 0;
                }
            }
        }
        if (D > 0) {
            this.member3417(L, D, R);
            G += D;
            D = 0;
        }
        this.member3416();
        this.rt7Core.member3418();
        this.rt7Core.member3419(this.member3403 - G);
    }

    member3411() {
        let z: number;
        let B: Material | undefined;

        v = 0;
        for (let A = this.member3402.getFirst(); A !== undefined; A = this.member3402.getNext()) {
            z = A.member2030().getMaterialID();
            B = undefined;
            if (z !== -1) {
                B = MaterialManager.getMaterial(z);
            }
            if (B !== undefined) {
                m[v++] = B;
            }
        }
        m.length = v;
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterials(m);
        for (let A = this.member3402.getFirst(); A !== undefined; A = this.member3402.getNext()) {
            z = A.member2030().getMaterialID();
            B = undefined;
            if (z !== -1) {
                B = MaterialManager.getMaterial(z);
            }
            if (B !== undefined) {
                let primaryTextureAtlas = this.textureAtlasesInfo.getPrimaryTextureAtlas();
                if (B.isHdr() && TextureManager.isTextureFloatSupported()) {
                    primaryTextureAtlas = this.textureAtlasesInfo.getSecondaryTextureAtlas();
                }
                A.member3390(
                    primaryTextureAtlas.getTextureSlotID(z),
                    primaryTextureAtlas.getTextureSize(z),
                    primaryTextureAtlas.isFloatTexture()
                );
            } else {
                A.member3390(0, 0, true);
            }
        }
    }

    member3413(C: Float32Array) {
        for (let z = this.member3402.getFirst(); z !== undefined; z = this.member3402.getNext()) {
            const particlesValue = z.getParticlesValue();
            for (let D = particlesValue.getFirst(); D !== undefined; D = particlesValue.getNext()) {
                const position = D.getPosition();
                D.member2024 = -(C[2] * position[0] + C[6] * position[1] + C[10] * position[2] + C[14]);
                if (D.member2024 !== Infinity && D.member2024 > 0) {
                    if (D.member2024 < o) {
                        o = D.member2024;
                    }
                    if (D.member2024 > n) {
                        n = D.member2024;
                    }
                }
            }
        }
    }

    member3414() {
        const E = Math.max(1, Math.ceil((n - o) / (e - 1)));
        for (let A = 0; A < h; A++) {
            i[A * (g + 1)] = 0;
        }
        for (let C = this.member3402.getFirst(); C !== undefined; C = this.member3402.getNext()) {
            this.rt7Core.member3420();
            const particlesValue = C.getParticlesValue();
            for (let F = particlesValue.getFirst(); F !== undefined; F = particlesValue.getNext()) {
                if (F.member2024 !== Infinity && F.member2024 > 0) {
                    const z = Math.floor((F.member2024 - o) / E);
                    const B = i[z * (g + 1)];
                    if (B < g) {
                        i[z * (g + 1)]++;
                        i[z * (g + 1) + 1 + B] = F.getID();
                    }
                }
            }
        }
        h = Math.ceil((n - o) / E);
    }

    member3417(C: GLProgram, z: number, B: ViewTransforms) {
        const gl = this.rt7Core.gl;
        const effectList = C.getEffectList();
        gl.bindBuffer(gl.ARRAY_BUFFER, r);
        gl.bufferData(this.rt7Core.gl.ARRAY_BUFFER, t, this.rt7Core.gl.DYNAMIC_DRAW);
        gl.vertexAttribPointer(C.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, gl.FLOAT, false, j, 0);
        gl.vertexAttribPointer(C.getAttributeLocation(ShaderElement.member265.id), 4, gl.UNSIGNED_BYTE, true, j, 28);
        if (effectList.isEnabled(EffectType.TEXTURE_ATLAS)) {
            gl.vertexAttribPointer(C.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, gl.FLOAT, false, j, 12);
            gl.vertexAttribPointer(C.getAttributeLocation(ShaderElement.member279.id), 4, gl.UNSIGNED_BYTE, false, j, 32);
        }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, y);
        gl.drawElements(this.rt7Core.polygonMode, z * 6, gl.UNSIGNED_SHORT, 0);
        this.rt7Core.incrementActiveBatchesCount();
        this.rt7Core.incrementTrianglesCount(z * 2);
        this.rt7Core.member3421(z);
        this.rt7Core.member3422();
    }

    member2129(B: ModelParticleSource, F: ArrayLike<number>, E: ArrayLike<number>, z: ArrayLike<number>, C: boolean) {
        if (!ParticleManager.member2055()) {
            return;
        }
        let emitter: ParticleEmitter | undefined;
        for (let A = this.member3402.getFirst(); A !== undefined; A = this.member3402.getNext()) {
            if (A.member3385() === B) {
                emitter = A;
                break;
            }
        }
        if (emitter === undefined) {
            emitter = ParticleEmitter.acquire({
                member3384: B
            });
            this.member3402.member2038(emitter);
            this.member3401 = true;
        }
        if (C !== undefined && C === true) {
            emitter.member3391();
        }
        emitter.member3400(F, E, z);
    }

    member3423() {}

    member3424() {
        for (let z = this.member3402.getFirst(); z !== undefined; z = this.member3402.getNext()) {
            z.destroy();
            this.member3402.remove(z);
        }
    }
}

class ParticleSystemDrawCommand extends DrawCommand {
    member3405: ParticleSystem | undefined;
    rt7Core: typeof RT7Core | undefined;
    pointLightEffect: { member990(lights: PointLightList | undefined): void } | undefined;
    member3406: PointLightList | undefined;
    member441: ViewTransforms | undefined;
    member3407: GLProgram | undefined;

    constructor() {
        super();
    }

    execute() {
        this.pointLightEffect.member990(this.member3406);
        this.member3405.member1618(this.member441, this.member3407);
        this.rt7Core.member587();
    }
}
function c() {
    return new ParticleSystemDrawCommand();
}

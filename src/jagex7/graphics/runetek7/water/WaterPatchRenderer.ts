// 858 f.ekr, bootstrap.bhy (module 194)
import { vec3 } from '../../../glMatrix/vec3';
import { mat3 } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { EffectList } from '../effects/EffectList';
import { RenderResource } from '../RenderResource';
import { RenderResourceTracker } from '../RenderResourceTracker';
import { MaterialManager } from '../materials/MaterialManager';
import { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { TextureAtlasSettings } from '../materials/textures/TextureAtlasSettings';
import { TextureManager } from '../materials/textures/TextureManager';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { DrawCommand } from '../renderer/DrawCommand';
import { ShaderType } from '../materials/shaders/ShaderType';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';
import { EffectManager } from '../effects/EffectManager';
import { EffectId } from '../effects/EffectId';
import { ReflectionManager } from '../reflection/ReflectionManager';
import { EffectType } from '../effects/EffectType';
import { ShadowQuality } from '../effects/shadows/ShadowQuality';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
const n = new Float32Array(4);
const m = vec3.create();
const d = vec3.create();
const b = mat3.create();
const a = mat4.create();
const e = quat4.create();
const g = new Float32Array(2);
const c = new EffectList();
const k = Math.pow(2, 16) - 1;
let i = 0;
i += 4 * 2;
i += 4 * 2;
i += 4 * 2;
i += 1 * 2;
i += 2;
export class WaterPatchRenderer extends RenderResource {
    declare member2239: boolean;
    declare member1564: any;
    declare member2246: Float32Array;
    declare waterColour: Float32Array;
    declare member2256: boolean;
    declare textureAtlasesInfo: TextureAtlasesInfo;
    declare member2257: boolean;
    declare faceCount: number;
    declare arrayBufferData: ArrayBuffer;
    declare indexBufferData: ArrayBuffer;
    declare member1567: boolean;
    declare member2262: number;
    declare member2264: number;
    declare member1573: any;
    declare member2265: any;
    declare rt7Core: any;
    declare member2240: any;
    declare member2248: any;
    declare member2249: any;
    declare member2250: any;
    declare member2251: any;
    declare member2252: any;
    declare member2253: any;
    declare member2254: any;
    declare member2255: any;
    declare member2241: any;
    declare member2247: any;
    declare member2258: Float32Array;
    declare member2259: Float32Array;
    declare member2260: Float32Array;
    declare member2261: Float32Array;
    declare width: any;
    declare length: any;
    declare arrayBufferDataShort: Int16Array;
    declare member2263: Uint16Array;
    declare member1571: any;
    declare member1701: any;
    declare arrayBufferId: any;
    declare indexBufferId: any;
    constructor(q) {
        super();
        this.member2239 = false;
        this.member1564 = null;
        this.member2246 = new Float32Array(4);
        this.waterColour = new Float32Array(3);
        this.member2256 = false;
        this.textureAtlasesInfo = null;
        this.member2257 = false;
        this.faceCount = 0;
        this.arrayBufferData = null;
        this.indexBufferData = null;
        this.member1567 = false;
        this.member2262 = 0;
        this.member2264 = 0;
        this.member1573 = {};
        this.init(q);
        this.member2265 = mat3.create();
        this.initRenderResource(RenderResourceTracker.member62);
    }
    init(q) {
        if (q.member2240 !== undefined && q.member2241 !== undefined) {
            this.rt7Core = q.rt7Core;
            this.member2240 = q.member2240;
            if (q.textureAtlasesInfo !== undefined) {
                this.textureAtlasesInfo = q.textureAtlasesInfo;
            }
            this.member2248 = MaterialManager.getMaterial(this.member2240.member2248);
            this.member2249 = MaterialManager.getMaterial(this.member2240.member2249);
            this.member2250 = MaterialManager.getMaterial(this.member2240.member2250);
            this.member2251 = MaterialManager.getMaterial(this.member2240.member2251);
            this.member2252 = this.member2240.member2252;
            this.member2253 = MaterialManager.getMaterial(this.member2240.member2253);
            this.member2254 = MaterialManager.getMaterial(this.member2240.member2254);
            this.member2255 = this.member2240.member2255;
            this.member2241 = q.member2241;
            this.member2266();
            this.member2267();
        } else if (q.rt7Core !== undefined && q.member680 !== undefined) {
            this.rt7Core = q.rt7Core;
            this.member2239 = q.member680.member2239;
            this.member2240 = q.member680.member2240;
            this.faceCount = q.member680.faceCount;
            this.arrayBufferData = q.member680.arrayBufferData;
            this.indexBufferData = q.member680.indexBufferData;
            this.textureAtlasesInfo = new TextureAtlasesInfo(q.member680.textureAtlasesInfo);
            this.member2248 = MaterialManager.getMaterial(this.member2240.member2248);
            this.member2249 = MaterialManager.getMaterial(this.member2240.member2249);
            this.member2250 = MaterialManager.getMaterial(this.member2240.member2250);
            this.member2251 = MaterialManager.getMaterial(this.member2240.member2251);
            this.member2252 = this.member2240.member2252;
            this.member2253 = MaterialManager.getMaterial(this.member2240.member2253);
            this.member2254 = MaterialManager.getMaterial(this.member2240.member2254);
            this.member2255 = this.member2240.member2255;
            this.member2256 = true;
            this.member2266();
            this.uploadState();
        } else {
            throw new Error('1827 ');
        }
    }
    member2266() {
        this.member2247 = [
            this.member2240.member2268 * TextureAtlasSettings.atlasTextureScale,
            this.member2240.member2269 * TextureAtlasSettings.atlasTextureScale
        ];
        this.member2246[0] = (this.member2240.member2246 >> 24) & 255;
        this.member2246[1] = (this.member2240.member2246 >> 16) & 255;
        this.member2246[2] = (this.member2240.member2246 >> 8) & 255;
        this.member2246[3] = this.member2240.member2246 & 255;
        if (this.member2248 !== undefined || this.member2249 !== undefined) {
            var q = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            if (this.member2248 !== undefined && this.member2248.isHdr() && TextureManager.isTextureFloatSupported()) {
                q = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            }
            if (q !== undefined) {
                if (this.member2248 !== undefined && this.member2248.member1361()) {
                    this.member2257 = true;
                }
                var r = this.member2248 !== undefined ? this.member2248.getSize() : this.member2249.getSize();
                this.member2258 = new Float32Array([
                    r * TextureAtlasSettings.atlasTextureScale,
                    this.member2248 !== undefined ? q.getTextureSlotID(this.member2248.getID()) : -1,
                    this.member2249 !== undefined ? q.getTextureSlotID(this.member2249.getID()) : -1,
                    this.member2240.member2270 / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
        if (this.member2250 !== undefined || this.member2251 !== undefined) {
            var q = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            if (this.member2250 !== undefined && this.member2250.isHdr() && TextureManager.isTextureFloatSupported()) {
                q = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            }
            if (q !== undefined) {
                if (this.member2250 !== undefined && this.member2250.member1361()) {
                    this.member2257 = true;
                }
                var r = this.member2248 !== undefined ? this.member2250.getSize() : this.member2251.getSize();
                this.member2259 = new Float32Array([
                    r * TextureAtlasSettings.atlasTextureScale,
                    this.member2250 !== undefined ? q.getTextureSlotID(this.member2250.getID()) : -1,
                    this.member2251 !== undefined ? q.getTextureSlotID(this.member2251.getID()) : -1,
                    this.member2240.member2271 / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
        if (this.member2253 !== undefined) {
            var q = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            if (this.member2253.isHdr() && TextureManager.isTextureFloatSupported()) {
                q = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            }
            if (q !== undefined) {
                this.member2260 = new Float32Array([
                    this.member2253.getSize() * TextureAtlasSettings.atlasTextureScale,
                    q.getTextureSlotID(this.member2253.getID()),
                    -1,
                    1 / this.member2240.member2272 / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
        if (this.member2254 !== undefined) {
            var q = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            if (this.member2254.isHdr() && TextureManager.isTextureFloatSupported()) {
                q = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            }
            if (q !== undefined) {
                this.member2261 = new Float32Array([
                    this.member2254.getSize() * TextureAtlasSettings.atlasTextureScale,
                    q.getTextureSlotID(this.member2254.getID()),
                    -1,
                    this.member2240.member2273 / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }
    member2274() {
        return this.member2240;
    }
    member2275() {
        return this.member2256;
    }
    member2276(s, u) {
        const r = this.member2277(s, u);
        this.member2278(r);
        const q = this.member2241(r[0], r[2]);
        const t = r[1] + this.member2240.member2279 - q;
        return t;
    }
    member2280(q, x) {
        const s = q * this.member2240.member1592;
        const u = x * this.member2240.member1592;
        const r = this.member2240.width - s;
        const t = this.member2240.length - u;
        let v = s < u ? s : u;
        v = v < r ? v : r;
        v = v < t ? v : t;
        if (v < 0) {
            v = 0;
        }
        return v;
    }
    member2267() {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterials([
                this.member2240.member2248,
                this.member2240.member2249,
                this.member2240.member2250,
                this.member2240.member2251,
                this.member2240.member2253,
                this.member2240.member2254
            ]);
        }
        this.width = Math.floor(this.member2240.width / this.member2240.member1592) + 2;
        this.length = Math.floor(this.member2240.length / this.member2240.member1592) + 2;
        this.arrayBufferData = new ArrayBuffer(this.width * this.length * i);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.width * this.length * 2 * 3 * 2);
        this.member2263 = new Uint16Array(this.indexBufferData);
        this.member2239 = false;
        if (this.member2240.member2281 !== 0) {
            for (var q = 0; q < this.width; ++q) {
                for (var y = 0; y < this.length; ++y) {
                    if (!this.member2239) {
                        this.member2239 = this.member2276(q, y) >= 0;
                    }
                    this.addVertex(q, y);
                    if (q < this.width - 1 && y < this.length - 1) {
                        this.member2263[this.faceCount * 3 + 0] = q * this.length + y;
                        this.member2263[this.faceCount * 3 + 1] = (q + 1) * this.length + y;
                        this.member2263[this.faceCount * 3 + 2] = q * this.length + y + 1;
                        this.faceCount++;
                        this.member2263[this.faceCount * 3 + 0] = (q + 1) * this.length + y;
                        this.member2263[this.faceCount * 3 + 1] = (q + 1) * this.length + y + 1;
                        this.member2263[this.faceCount * 3 + 2] = q * this.length + y + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const s = new ArrayBuffer(this.width * this.length * 2);
            const t = new Uint16Array(s);
            const v = new ArrayBuffer(this.width * this.length);
            for (var q = 0; q < this.width; ++q) {
                for (var y = 0; y < this.length; ++y) {
                    const z = this.member2276(q, y);
                    this.member2239 ||= z >= 0;
                    const u = this.member2280(q, y);
                    const r = z < 0 || z <= this.member2240.member2282 * 8 || u <= this.member2240.member2283 * 1.5;
                    v[q * this.length + y] = !r;
                    t[q * this.length + y] = k;
                }
            }
            this.member2284(t, v, 0, this.width, 0, this.length);
        }
        if (this.rt7Core !== undefined) {
            this.uploadState();
        }
        this.member2256 = true;
    }
    member2284(q, E, G, F, D, B) {
        if (F - G === 0 || B - D === 0) {
            return;
        }
        const t = new Array();
        let s = 1;
        t[0] = [G, F, D, B];
        while (s > 0) {
            --s;
            G = t[s][0];
            F = t[s][1];
            D = t[s][2];
            B = t[s][3];
            const A = F - G;
            const v = B - D;
            var C;
            if (A > 1 && v > 1) {
                C = true;
                for (let z = G; C && z <= F; z++) {
                    if (z <= 0 || z >= this.width) {
                        C = false;
                        continue;
                    }
                    for (let r = D; r <= B; r++) {
                        if (r <= 0 || r >= this.length) {
                            C = false;
                            break;
                        }
                        if (!E[z * this.length + r]) {
                            C = false;
                            break;
                        }
                    }
                }
            } else {
                C = A === 1 && v === 1;
            }
            if (C) {
                this.member2285(q, G, D);
                this.member2285(q, F, D);
                this.member2285(q, G, B);
                this.member2285(q, F, B);
                this.member2263[this.faceCount * 3 + 0] = q[G * this.length + D];
                this.member2263[this.faceCount * 3 + 1] = q[F * this.length + D];
                this.member2263[this.faceCount * 3 + 2] = q[G * this.length + B];
                this.faceCount++;
                this.member2263[this.faceCount * 3 + 0] = q[F * this.length + D];
                this.member2263[this.faceCount * 3 + 1] = q[F * this.length + B];
                this.member2263[this.faceCount * 3 + 2] = q[G * this.length + B];
                this.faceCount++;
            } else {
                const y = Math.floor(A / 2);
                const u = Math.floor(v / 2);
                if (y > 0 && u > 0) {
                    t[s++] = [G, G + y, D, D + u];
                }
                if (F - y - G > 0 && u > 0) {
                    t[s++] = [G + y, F, D, D + u];
                }
                if (y > 0 && B - u - D > 0) {
                    t[s++] = [G, G + y, D + u, B];
                }
                if (F - y - G > 0 && B - u - D > 0) {
                    t[s++] = [G + y, F, D + u, B];
                }
            }
        }
    }
    member2285(r, q, s) {
        if (r[q * this.length + s] === k) {
            r[q * this.length + s] = this.member2262 / i;
            this.addVertex(q, s);
        }
    }
    addVertex(r, u) {
        const q = this.member2277(r, u);
        let s = this.member2278(q, d);
        this.arrayBufferDataShort[this.member2262 / 2] = Math.round(q[0] / this.member2240.member1592);
        this.member2262 += 2;
        this.arrayBufferDataShort[this.member2262 / 2] = q[1];
        this.member2262 += 2;
        this.arrayBufferDataShort[this.member2262 / 2] = Math.round(q[2] / this.member2240.member1592);
        this.member2262 += 2;
        this.arrayBufferDataShort[this.member2262 / 2] = s[1] - this.member2241(s[0], s[2]);
        this.member2262 += 2;
        const t = this.member2280(r, u);
        s = this.member2277(r, u + 1);
        this.member2278(s);
        this.arrayBufferDataShort[this.member2262 / 2] = s[1];
        this.member2262 += 2;
        this.arrayBufferDataShort[this.member2262 / 2] = s[1] - this.member2241(s[0], s[2]);
        this.member2262 += 2;
        s = this.member2277(r + 1, u);
        this.member2278(s);
        this.arrayBufferDataShort[this.member2262 / 2] = s[1];
        this.member2262 += 2;
        this.arrayBufferDataShort[this.member2262 / 2] = s[1] - this.member2241(s[0], s[2]);
        this.member2262 += 2;
        s = this.member2277(r, u - 1);
        this.member2278(s);
        this.arrayBufferDataShort[this.member2262 / 2] = s[1];
        this.member2262 += 2;
        this.arrayBufferDataShort[this.member2262 / 2] = s[1] - this.member2241(s[0], s[2]);
        this.member2262 += 2;
        s = this.member2277(r - 1, u);
        this.member2278(s);
        this.arrayBufferDataShort[this.member2262 / 2] = s[1];
        this.member2262 += 2;
        this.arrayBufferDataShort[this.member2262 / 2] = s[1] - this.member2241(s[0], s[2]);
        this.member2262 += 2;
        this.arrayBufferDataShort[this.member2262 / 2] = t;
        this.member2262 += 2;
        this.member2262 += 2;
    }
    member2277(q, t) {
        let r = this.member2240.width / 2;
        r = Math.floor(r / this.member2240.member1592) * this.member2240.member1592;
        let s = this.member2240.length / 2;
        s = Math.floor(s / this.member2240.member1592) * this.member2240.member1592;
        m[0] = q * this.member2240.member1592 - r;
        m[2] = t * this.member2240.member1592 - s;
        m[1] = 0;
        return m;
    }
    member2278(q, r?: any) {
        if (r === undefined) {
            r = q;
        }
        quat4.multiplyVec3(this.member2240.rotation, q, r);
        r[1] += this.member2240.origin[1];
        return r;
    }
    uploadState() {
        this.member1571 = this.arrayBufferData.byteLength;
        this.member1701 = this.indexBufferData.byteLength;
        this.arrayBufferId = this.rt7Core.gl.createBuffer();
        this.rt7Core.gl.bindBuffer(this.rt7Core.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.rt7Core.gl.bufferData(this.rt7Core.gl.ARRAY_BUFFER, this.arrayBufferData, this.rt7Core.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.rt7Core.gl.createBuffer();
        this.rt7Core.gl.bindBuffer(this.rt7Core.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.rt7Core.gl.bufferData(this.rt7Core.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.rt7Core.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.member1567 = true;
    }
    gatherDrawCommands(drawableQueue, A, y, v, u, t) {
        if (this.member2256 && !this.member2239) {
            return;
        }
        const drawCommand = DrawCommandPool.allocate(DrawCommandType.WATER, createWaterDrawCommand);
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const r = effect.member987();
        drawCommand.drawEyeDepth = drawableQueue.drawEyeDepth;
        drawCommand.member2286 = this;
        drawCommand.pointLightEffect = effect;
        drawCommand.member2287 = r;
        drawCommand.member1938 = A;
        drawCommand.member441 = y;
        drawCommand.member1610 = v;
        drawCommand.member1611 = u;
        drawCommand.member1612 = t;
        drawableQueue.append(drawCommand);
    }
    member1630(t, K, J, G, F) {
        const gl = this.rt7Core.gl;
        if (!this.member2256) {
            this.member2267();
        }
        if (!this.member2256) {
            return;
        }
        if (!this.member2239) {
            return;
        }
        const effects = EffectManager.getEffectState();
        const z = effects.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const u = effects.member522(EffectId.SUNLIGHT_SHADOWS);
        const v = effects.member522(EffectId.member96);
        const B = effects.member1020();
        if (u) {
            return;
        }
        if (v) {
            return;
        }
        if (ReflectionManager.member1194()) {
            return;
        }
        this.rt7Core.setBlendState(true);
        c.reset();
        c.enable(EffectType.member89);
        c.enable(EffectType.SPECULAR_LIGHTING);
        c.enable(EffectType.TEXTURE_ATLAS);
        if (this.member2257) {
            c.enable(EffectType.member124);
        }
        if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
            c.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
        }
        if (effects.isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            c.enable(EffectType.LIGHT_SCATTERING);
        }
        if (effects.isEffectEnabled(EffectId.member500)) {
            c.enable(EffectType.DISTANCE_FOG);
        }
        if (effects.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
            c.enable(EffectType.SHADOW_MAP);
            const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
            ShadowQuality.member894(c, effect.member967());
        }
        if (ReflectionManager.member1020() && B) {
            c.enable(EffectType.GLOBAL_ENVIRONMENTMAPPING);
            c.enable(EffectType.REFLECTION);
        }
        c.enable(EffectType.ENVIRONMENT_CUBE);
        const program = ShaderManager.getShader(ShaderType.WATER.id, c);
        const effectList = program.getEffectList();
        const oesVaoExt = this.rt7Core.getOESVaoExt();
        let x = this.member1573[effectList];
        ShaderManager.bindShader(program, oesVaoExt === undefined || x === undefined);
        if (x !== undefined) {
            oesVaoExt.bindVertexArrayOES(x);
        } else {
            if (oesVaoExt !== undefined) {
                x = this.member1573[effectList] = oesVaoExt.createVertexArrayOES();
                oesVaoExt.bindVertexArrayOES(x);
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.aVertexPosition.id));
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member275.id));
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member276.id));
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member277.id));
            }
            gl.bindBuffer(gl.ARRAY_BUFFER, this.arrayBufferId);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, gl.SHORT, false, i, 0);
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member275.id), 4, gl.SHORT, false, i, 8);
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member276.id), 4, gl.SHORT, false, i, 16);
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member277.id), 1, gl.SHORT, false, i, 24);
        }
        K.member1631(program);
        program.setUniform(ShaderElement.uModelMatrix, J);
        quat4.member334(this.member2240.rotation, this.member2265);
        program.setUniform(ShaderElement.member148, this.member2265);
        program.setUniform(ShaderElement.member255, this.member2240.origin[1]);
        if (effectList.isEnabled(EffectType.TEXTURE_ATLAS)) {
            TextureAtlasManager.bindTextureAtlases(this.textureAtlasesInfo, program);
        }
        if (effectList.isEnabled(EffectType.member88) || effectList.isEnabled(EffectType.member89)) {
            effects.member943(program);
            if (effectList.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                program.setUniform(ShaderElement.uSpecularIntensity, this.member2240.member1928);
            }
        }
        if (F !== undefined) {
            program.setUniform(ShaderElement.member230, F);
        } else {
            program.setUniform(ShaderElement.member230, n);
        }
        if (effectList.isEnabled(EffectType.SHADOW_MAP)) {
            const q = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
            program.setUniform(ShaderElement.uSunlightViewMatrix, q.geSuntLightViewMatrix());
            q.member982(program);
        }
        if (effectList.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            const s = ReflectionManager.member1179();
            const r = ReflectionManager.member1180();
            g[0] = s / this.rt7Core.clipRectWidth / s;
            g[1] = r / this.rt7Core.clipRectHeight / r;
            program.setUniform(ShaderElement.member208, g);
            ReflectionManager.member1196(program);
            ReflectionManager.member1197(program);
        }
        if (effectList.isEnabled(EffectType.LIGHT_SCATTERING)) {
            effects.member1026(EffectId.LIGHT_SCATTERING, program);
        }
        if (effectList.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            effects.member1026(EffectId.member501, program);
        }
        if (effectList.isEnabled(EffectType.DISTANCE_FOG)) {
            effects.member1026(EffectId.member500, program);
        }
        program.setUniform(ShaderElement.uTime, t);
        program.setUniform(ShaderElement.member231, this.member2247);
        program.setUniform(ShaderElement.member232, this.member2240.member2281);
        program.setUniform(ShaderElement.member243, this.member2240.member2290 / (Math.PI * 2));
        program.setUniform(ShaderElement.member233, this.member2240.member1591 / 256);
        program.setUniform(ShaderElement.member234, this.member2240.member1592);
        program.setUniform(ShaderElement.member238, this.member2240.member2283);
        program.setUniform(ShaderElement.member239, this.member2240.member2282);
        program.setUniform(ShaderElement.member244, this.member2240.member2291);
        program.setUniform(ShaderElement.member240, this.member2240.member2292);
        program.setUniform(ShaderElement.member241, this.member2246);
        if (effectList.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || effectList.isEnabled(EffectType.REFLECTION)) {
            program.setUniform(ShaderElement.member245, this.member2240.member2293);
        } else {
            program.setUniform(ShaderElement.member246, this.member2240.member2293);
        }
        program.setUniform(ShaderElement.member253, this.member2240.member2279);
        program.setUniform(ShaderElement.uSpecularShininess, this.member2240.member2294);
        program.setUniform(ShaderElement.uSunColour, this.member2240.member1372);
        if (effectList.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let H = 1 - Math.abs(ReflectionManager.member1182() - this.member2240.origin[1]) / 256;
            if (H < 0) {
                H = 0;
            } else if (H > 0) {
                H = 1;
            }
            program.setUniform(ShaderElement.member254, H * ReflectionManager.member1184());
        }
        program.setUniform(ShaderElement.member242, this.member2240.member2295);
        program.setUniform(ShaderElement.member247, this.member2240.member2296);
        program.setUniform(ShaderElement.member248, this.member2297(t));
        this.waterColour[0] = ((this.member2240.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.member2240.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.member2240.waterColour & 255) / 255;
        program.setUniform(ShaderElement.member210, this.waterColour);
        program.setUniform(ShaderElement.member211, this.member2240.member1673);
        program.setUniform(ShaderElement.member212, this.member2240.member1674);
        if (this.member2258 !== undefined) {
            program.setUniform(ShaderElement.member235, this.member2258);
        }
        if (this.member2259 !== undefined) {
            program.setUniform(ShaderElement.member236, this.member2259);
        }
        if (this.member2260 !== undefined) {
            if (this.member2240.member2272 !== 0) {
                this.member2260[3] = 1 / this.member2240.member2272;
            }
            program.setUniform(ShaderElement.member237, this.member2260);
        }
        if (this.member2261 !== undefined) {
            program.setUniform(ShaderElement.member249, this.member2261);
        }
        program.setUniform(ShaderElement.member147, this.member2240.member2298);
        this.rt7Core.disableDepthMask();
        gl.drawElements(this.rt7Core.polygonMode, this.faceCount * 3, gl.UNSIGNED_SHORT, 0);
        this.rt7Core.enableDepthMask();
        if (oesVaoExt !== undefined) {
            oesVaoExt.bindVertexArrayOES(null);
        }
        this.rt7Core.incrementActiveBatchesCount();
        this.rt7Core.incrementTrianglesCount(this.faceCount);
        this.rt7Core.member587();
    }
    member2297(r) {
        if (this.member2252 === 0 || this.member2251 === undefined) {
            return 0;
        }
        let q = r % (2 * this.member2252);
        if (q > this.member2252) {
            q = 2 * this.member2252 - q;
        }
        return q / this.member2252;
    }
    serialize() {
        return {
            member2239: this.member2239,
            member2240: this.member2240,
            faceCount: this.faceCount,
            arrayBufferData: this.arrayBufferData,
            indexBufferData: this.indexBufferData,
            textureAtlasesInfo: this.textureAtlasesInfo.serialize(false)
        };
    }
    destroy() {
        if (this.rt7Core !== undefined) {
            const oesVaoExt = this.rt7Core.getOESVaoExt();
            if (oesVaoExt !== undefined) {
                for (let q in this.member1573) {
                    oesVaoExt.deleteVertexArrayOES(this.member1573[q]);
                }
                this.member1573 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo.destroy();
        }
        if (this.member1567) {
            this.rt7Core.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.rt7Core.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }
    getVboMemoryUsage() {
        if (this.member1567) {
            let q = 0;
            q += this.member1571;
            q += this.member1701;
            return q;
        } else {
            return 0;
        }
    }
}
class WaterDrawCommand extends DrawCommand {
    declare shaderTypeID: any;
    declare member2286: any;
    declare pointLightEffect: any;
    declare member2287: any;
    declare member1938: any;
    declare member441: any;
    declare member1610: any;
    declare member1611: any;
    declare member1612: any;
    constructor() {
        super();
        this.shaderTypeID = ShaderType.WATER.id;
        this.member2286 = undefined;
        this.pointLightEffect = undefined;
        this.member2287 = undefined;
        this.member1938 = undefined;
        this.member441 = undefined;
        this.member1610 = undefined;
        this.member1611 = undefined;
        this.member1612 = undefined;
    }
    execute() {
        this.pointLightEffect.member990(this.member2287);
        this.member2286.member1630(this.member1938, this.member441, this.member1610, this.member1611, this.member1612);
    }
}
var createWaterDrawCommand = function () {
    return new WaterDrawCommand();
};

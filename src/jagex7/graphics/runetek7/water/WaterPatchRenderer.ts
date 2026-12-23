// 858 f.ekr, bootstrap.bhy (module 194)
import type { RT7Core } from '../RT7Core';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { PointLightList } from '../lighting/PointLightList';
import type { Material } from '../materials/Material';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { WaterPatch } from './WaterPatch';
import { vec3 } from '../../../glMatrix/vec3';
import { mat3 } from '../../../glMatrix/mat3';
import { quat4 } from '../../../glMatrix/quat4';
import { EffectList } from '../effects/EffectList';
import { RenderResource } from '../RenderResource';
import { RenderResourceTracker } from '../RenderResourceTracker';
import { MaterialManager } from '../materials/MaterialManager';
import { TextureAtlasesInfo, type SerializedTextureAtlases } from '../materials/textures/TextureAtlasesInfo';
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

export interface SerializedWaterPatch {
    hasVisibleSurface: boolean;
    patch: WaterPatch;
    faceCount: number;
    arrayBufferData: ArrayBuffer | null;
    indexBufferData: ArrayBuffer | null;
    textureAtlasesInfo: SerializedTextureAtlases;
}

interface WaterPatchOptions {
    patch?: WaterPatch;
    sampleHeight?: (x: number, z: number) => number;
    rt7Core?: typeof RT7Core;
    textureAtlasesInfo?: TextureAtlasesInfo;
    member680?: SerializedWaterPatch;
}

const n = new Float32Array(4);
const m = vec3.create();
const d = vec3.create();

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
    hasVisibleSurface: boolean = false;

    readonly member1564: null | undefined = null;
    readonly foamColour: Float32Array;
    readonly waterColour: Float32Array;

    geometryReady: boolean = false;
    textureAtlasesInfo: TextureAtlasesInfo | null = null;
    member2257: boolean = false;
    faceCount: number = 0;
    arrayBufferData: ArrayBuffer | null = null;
    indexBufferData: ArrayBuffer | null = null;
    member1567: boolean = false;
    vertexByteOffset: number = 0;

    readonly member2264: number = 0;

    member1573: Record<string, WebGLVertexArrayObjectOES> = {};

    readonly rotationMatrix: Float32Array;

    rt7Core: typeof RT7Core | undefined;
    patch: WaterPatch;
    diffuseMaterial: Material | undefined;
    normalMaterial: Material | undefined;
    secondaryDiffuseMaterial: Material | undefined;
    secondaryNormalMaterial: Material | undefined;
    blendDuration: number;
    foamMaterial: Material | undefined;
    blendMaskMaterial: Material | undefined;
    blendMaskSpeed: number;
    sampleHeight: (x: number, z: number) => number;
    flowVelocity: number[];
    primaryTextureParams: Float32Array | undefined;
    secondaryTextureParams: Float32Array | undefined;
    foamTextureParams: Float32Array | undefined;
    blendMaskParams: Float32Array | undefined;
    width: number;
    length: number;
    arrayBufferDataShort: Int16Array;
    indices: Uint16Array;
    member1571: number;
    member1701: number;
    arrayBufferId: WebGLBuffer | null;
    indexBufferId: WebGLBuffer | null;

    constructor(options: WaterPatchOptions) {
        super();
        this.foamColour = new Float32Array(4);
        this.waterColour = new Float32Array(3);
        this.init(options);
        this.rotationMatrix = mat3.create();
        this.initRenderResource(RenderResourceTracker.member62);
    }

    init(options: WaterPatchOptions) {
        if (options.patch !== undefined && options.sampleHeight !== undefined) {
            this.rt7Core = options.rt7Core;
            this.patch = options.patch;
            if (options.textureAtlasesInfo !== undefined) {
                this.textureAtlasesInfo = options.textureAtlasesInfo;
            }
            this.resolveMaterials();
            this.sampleHeight = options.sampleHeight;
            this.prepareTextures();
            this.buildGeometry();
        } else if (options.rt7Core !== undefined && options.member680 !== undefined) {
            this.rt7Core = options.rt7Core;
            this.hasVisibleSurface = options.member680.hasVisibleSurface;
            this.patch = options.member680.patch;
            this.faceCount = options.member680.faceCount;
            this.arrayBufferData = options.member680.arrayBufferData;
            this.indexBufferData = options.member680.indexBufferData;
            this.textureAtlasesInfo = new TextureAtlasesInfo(options.member680.textureAtlasesInfo);
            this.resolveMaterials();
            this.geometryReady = true;
            this.prepareTextures();
            this.uploadState();
        } else {
            throw new Error('1827 ');
        }
    }

    private resolveMaterials(): void {
        this.diffuseMaterial = MaterialManager.getMaterial(this.patch.material.diffuseMaterialId);
        this.normalMaterial = MaterialManager.getMaterial(this.patch.material.normalMaterialId);
        this.secondaryDiffuseMaterial = MaterialManager.getMaterial(this.patch.material.secondaryDiffuseMaterialId);
        this.secondaryNormalMaterial = MaterialManager.getMaterial(this.patch.material.secondaryNormalMaterialId);
        this.blendDuration = this.patch.material.blendDuration;
        this.foamMaterial = MaterialManager.getMaterial(this.patch.material.foamMaterialId);
        this.blendMaskMaterial = MaterialManager.getMaterial(this.patch.material.blendMaskMaterialId);
        this.blendMaskSpeed = this.patch.material.blendMaskSpeed;
    }

    prepareTextures() {
        this.flowVelocity = [
            this.patch.flowX * TextureAtlasSettings.atlasTextureScale,
            this.patch.flowZ * TextureAtlasSettings.atlasTextureScale
        ];
        this.foamColour[0] = (this.patch.material.foamRgba >> 24) & 255;
        this.foamColour[1] = (this.patch.material.foamRgba >> 16) & 255;
        this.foamColour[2] = (this.patch.material.foamRgba >> 8) & 255;
        this.foamColour[3] = this.patch.material.foamRgba & 255;
        if (this.diffuseMaterial !== undefined || this.normalMaterial !== undefined) {
            let q = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            if (this.diffuseMaterial !== undefined && this.diffuseMaterial.isHdr() && TextureManager.isTextureFloatSupported()) {
                q = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            }
            if (q !== undefined) {
                if (this.diffuseMaterial !== undefined && this.diffuseMaterial.member1361()) {
                    this.member2257 = true;
                }
                const r = this.diffuseMaterial !== undefined ? this.diffuseMaterial.getSize() : this.normalMaterial.getSize();
                this.primaryTextureParams = new Float32Array([
                    r * TextureAtlasSettings.atlasTextureScale,
                    this.diffuseMaterial !== undefined ? q.getTextureSlotID(this.diffuseMaterial.getID()) : -1,
                    this.normalMaterial !== undefined ? q.getTextureSlotID(this.normalMaterial.getID()) : -1,
                    this.patch.material.materialScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
        if (this.secondaryDiffuseMaterial !== undefined || this.secondaryNormalMaterial !== undefined) {
            let q = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            if (
                this.secondaryDiffuseMaterial !== undefined &&
                this.secondaryDiffuseMaterial.isHdr() &&
                TextureManager.isTextureFloatSupported()
            ) {
                q = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            }
            if (q !== undefined) {
                if (this.secondaryDiffuseMaterial !== undefined && this.secondaryDiffuseMaterial.member1361()) {
                    this.member2257 = true;
                }
                const r =
                    this.diffuseMaterial !== undefined ? this.secondaryDiffuseMaterial.getSize() : this.secondaryNormalMaterial.getSize();
                this.secondaryTextureParams = new Float32Array([
                    r * TextureAtlasSettings.atlasTextureScale,
                    this.secondaryDiffuseMaterial !== undefined ? q.getTextureSlotID(this.secondaryDiffuseMaterial.getID()) : -1,
                    this.secondaryNormalMaterial !== undefined ? q.getTextureSlotID(this.secondaryNormalMaterial.getID()) : -1,
                    this.patch.material.secondaryMaterialScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
        if (this.foamMaterial !== undefined) {
            let q = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            if (this.foamMaterial.isHdr() && TextureManager.isTextureFloatSupported()) {
                q = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            }
            if (q !== undefined) {
                this.foamTextureParams = new Float32Array([
                    this.foamMaterial.getSize() * TextureAtlasSettings.atlasTextureScale,
                    q.getTextureSlotID(this.foamMaterial.getID()),
                    -1,
                    1 / this.patch.material.foamMaterialScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
        if (this.blendMaskMaterial !== undefined) {
            let q = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            if (this.blendMaskMaterial.isHdr() && TextureManager.isTextureFloatSupported()) {
                q = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            }
            if (q !== undefined) {
                this.blendMaskParams = new Float32Array([
                    this.blendMaskMaterial.getSize() * TextureAtlasSettings.atlasTextureScale,
                    q.getTextureSlotID(this.blendMaskMaterial.getID()),
                    -1,
                    this.patch.material.blendMaskScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }

    getPatch() {
        return this.patch;
    }

    getGeometryReady() {
        return this.geometryReady;
    }

    member2276(gridX: number, gridZ: number) {
        const r = this.member2277(gridX, gridZ);
        this.member2278(r);
        const q = this.sampleHeight(r[0], r[2]);
        const t = r[1] + this.patch.material.heightOffset - q;
        return t;
    }

    member2280(gridX: number, gridZ: number) {
        const s = gridX * this.patch.gridSize;
        const u = gridZ * this.patch.gridSize;
        const r = this.patch.width - s;
        const t = this.patch.length - u;
        let v = s < u ? s : u;
        v = v < r ? v : r;
        v = v < t ? v : t;
        if (v < 0) {
            v = 0;
        }
        return v;
    }

    buildGeometry() {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterials([
                this.diffuseMaterial,
                this.normalMaterial,
                this.secondaryDiffuseMaterial,
                this.secondaryNormalMaterial,
                this.foamMaterial,
                this.blendMaskMaterial
            ]);
        }
        this.width = Math.floor(this.patch.width / this.patch.gridSize) + 2;
        this.length = Math.floor(this.patch.length / this.patch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.width * this.length * i);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.width * this.length * 2 * 3 * 2);
        this.indices = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.patch.material.waveAmplitude !== 0) {
            for (let q = 0; q < this.width; ++q) {
                for (let y = 0; y < this.length; ++y) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = this.member2276(q, y) >= 0;
                    }
                    this.addVertex(q, y);
                    if (q < this.width - 1 && y < this.length - 1) {
                        this.indices[this.faceCount * 3 + 0] = q * this.length + y;
                        this.indices[this.faceCount * 3 + 1] = (q + 1) * this.length + y;
                        this.indices[this.faceCount * 3 + 2] = q * this.length + y + 1;
                        this.faceCount++;
                        this.indices[this.faceCount * 3 + 0] = (q + 1) * this.length + y;
                        this.indices[this.faceCount * 3 + 1] = (q + 1) * this.length + y + 1;
                        this.indices[this.faceCount * 3 + 2] = q * this.length + y + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const s = new ArrayBuffer(this.width * this.length * 2);
            const t = new Uint16Array(s);
            // The original cache stores booleans as indexed properties of the buffer object.
            const v = new ArrayBuffer(this.width * this.length) as ArrayBuffer & Record<number, boolean>;
            for (let q = 0; q < this.width; ++q) {
                for (let y = 0; y < this.length; ++y) {
                    const z = this.member2276(q, y);
                    this.hasVisibleSurface ||= z >= 0;
                    const u = this.member2280(q, y);
                    const r = z < 0 || z <= this.patch.material.opacityDepth * 8 || u <= this.patch.material.edgeFadeDistance * 1.5;
                    v[q * this.length + y] = !r;
                    t[q * this.length + y] = k;
                }
            }
            this.member2284(t, v, 0, this.width, 0, this.length);
        }
        if (this.rt7Core !== undefined) {
            this.uploadState();
        }
        this.geometryReady = true;
    }

    member2284(indices: Uint16Array, mergeable: Record<number, boolean>, startX: number, endX: number, startZ: number, endZ: number) {
        if (endX - startX === 0 || endZ - startZ === 0) {
            return;
        }
        const t: [number, number, number, number][] = [];
        let s = 1;
        t[0] = [startX, endX, startZ, endZ];
        while (s > 0) {
            --s;
            startX = t[s][0];
            endX = t[s][1];
            startZ = t[s][2];
            endZ = t[s][3];
            const A = endX - startX;
            const v = endZ - startZ;
            let C: boolean;
            if (A > 1 && v > 1) {
                C = true;
                for (let z = startX; C && z <= endX; z++) {
                    if (z <= 0 || z >= this.width) {
                        C = false;
                        continue;
                    }
                    for (let r = startZ; r <= endZ; r++) {
                        if (r <= 0 || r >= this.length) {
                            C = false;
                            break;
                        }
                        if (!mergeable[z * this.length + r]) {
                            C = false;
                            break;
                        }
                    }
                }
            } else {
                C = A === 1 && v === 1;
            }
            if (C) {
                this.member2285(indices, startX, startZ);
                this.member2285(indices, endX, startZ);
                this.member2285(indices, startX, endZ);
                this.member2285(indices, endX, endZ);
                this.indices[this.faceCount * 3 + 0] = indices[startX * this.length + startZ];
                this.indices[this.faceCount * 3 + 1] = indices[endX * this.length + startZ];
                this.indices[this.faceCount * 3 + 2] = indices[startX * this.length + endZ];
                this.faceCount++;
                this.indices[this.faceCount * 3 + 0] = indices[endX * this.length + startZ];
                this.indices[this.faceCount * 3 + 1] = indices[endX * this.length + endZ];
                this.indices[this.faceCount * 3 + 2] = indices[startX * this.length + endZ];
                this.faceCount++;
            } else {
                const y = Math.floor(A / 2);
                const u = Math.floor(v / 2);
                if (y > 0 && u > 0) {
                    t[s++] = [startX, startX + y, startZ, startZ + u];
                }
                if (endX - y - startX > 0 && u > 0) {
                    t[s++] = [startX + y, endX, startZ, startZ + u];
                }
                if (y > 0 && endZ - u - startZ > 0) {
                    t[s++] = [startX, startX + y, startZ + u, endZ];
                }
                if (endX - y - startX > 0 && endZ - u - startZ > 0) {
                    t[s++] = [startX + y, endX, startZ + u, endZ];
                }
            }
        }
    }

    member2285(indices: Uint16Array, gridX: number, gridZ: number) {
        if (indices[gridX * this.length + gridZ] === k) {
            indices[gridX * this.length + gridZ] = this.vertexByteOffset / i;
            this.addVertex(gridX, gridZ);
        }
    }

    addVertex(gridX: number, gridZ: number) {
        const q = this.member2277(gridX, gridZ);
        let s = this.member2278(q, d);
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = Math.round(q[0] / this.patch.gridSize);
        this.vertexByteOffset += 2;
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = q[1];
        this.vertexByteOffset += 2;
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = Math.round(q[2] / this.patch.gridSize);
        this.vertexByteOffset += 2;
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = s[1] - this.sampleHeight(s[0], s[2]);
        this.vertexByteOffset += 2;
        const t = this.member2280(gridX, gridZ);
        s = this.member2277(gridX, gridZ + 1);
        this.member2278(s);
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = s[1];
        this.vertexByteOffset += 2;
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = s[1] - this.sampleHeight(s[0], s[2]);
        this.vertexByteOffset += 2;
        s = this.member2277(gridX + 1, gridZ);
        this.member2278(s);
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = s[1];
        this.vertexByteOffset += 2;
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = s[1] - this.sampleHeight(s[0], s[2]);
        this.vertexByteOffset += 2;
        s = this.member2277(gridX, gridZ - 1);
        this.member2278(s);
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = s[1];
        this.vertexByteOffset += 2;
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = s[1] - this.sampleHeight(s[0], s[2]);
        this.vertexByteOffset += 2;
        s = this.member2277(gridX - 1, gridZ);
        this.member2278(s);
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = s[1];
        this.vertexByteOffset += 2;
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = s[1] - this.sampleHeight(s[0], s[2]);
        this.vertexByteOffset += 2;
        this.arrayBufferDataShort[this.vertexByteOffset / 2] = t;
        this.vertexByteOffset += 2;
        this.vertexByteOffset += 2;
    }

    member2277(gridX: number, gridZ: number) {
        let r = this.patch.width / 2;
        r = Math.floor(r / this.patch.gridSize) * this.patch.gridSize;
        let s = this.patch.length / 2;
        s = Math.floor(s / this.patch.gridSize) * this.patch.gridSize;
        m[0] = gridX * this.patch.gridSize - r;
        m[2] = gridZ * this.patch.gridSize - s;
        m[1] = 0;
        return m;
    }

    member2278(localPoint: Float32Array, out?: Float32Array) {
        if (out === undefined) {
            out = localPoint;
        }
        quat4.multiplyVec3(this.patch.rotation, localPoint, out);
        out[1] += this.patch.origin[1];
        return out;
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

    gatherDrawCommands(
        queue: DrawableQueueManager,
        time: number,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        tint: Float32Array
    ) {
        if (this.geometryReady && !this.hasVisibleSurface) {
            return;
        }
        const drawCommand = DrawCommandPool.allocate(DrawCommandType.WATER, createWaterDrawCommand);
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const r = effect.member987();
        drawCommand.drawEyeDepth = queue.drawEyeDepth;
        drawCommand.member2286 = this;
        drawCommand.pointLightEffect = effect;
        drawCommand.member2287 = r;
        drawCommand.member1938 = time;
        drawCommand.member441 = viewTransforms;
        drawCommand.member1610 = modelMatrix;
        drawCommand.member1611 = normalMatrix;
        drawCommand.member1612 = tint;
        queue.append(drawCommand);
    }

    member1630(time: number, viewTransforms: ViewTransforms, modelMatrix: Float32Array, normalMatrix: Float32Array, tint: Float32Array) {
        const gl = this.rt7Core.gl;
        if (!this.geometryReady) {
            this.buildGeometry();
        }
        if (!this.geometryReady) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const effects = EffectManager.getEffectState();
        effects.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const u = effects.isActive(EffectId.SUNLIGHT_SHADOWS);
        const v = effects.isActive(EffectId.member96);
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
        let x = this.member1573[String(effectList)];
        ShaderManager.bindShader(program, oesVaoExt === undefined || x === undefined);
        if (x !== undefined) {
            oesVaoExt.bindVertexArrayOES(x);
        } else {
            if (oesVaoExt !== undefined) {
                x = this.member1573[String(effectList)] = oesVaoExt.createVertexArrayOES();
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
        viewTransforms.member1631(program);
        program.setUniform(ShaderElement.uModelMatrix, modelMatrix);
        quat4.member334(this.patch.rotation, this.rotationMatrix);
        program.setUniform(ShaderElement.member148, this.rotationMatrix);
        program.setUniform(ShaderElement.member255, this.patch.origin[1]);
        if (effectList.isEnabled(EffectType.TEXTURE_ATLAS)) {
            TextureAtlasManager.bindTextureAtlases(this.textureAtlasesInfo, program);
        }
        if (effectList.isEnabled(EffectType.member88) || effectList.isEnabled(EffectType.member89)) {
            effects.member943(program);
            if (effectList.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                program.setUniform(ShaderElement.uSpecularIntensity, this.patch.material.specularFactor);
            }
        }
        if (tint !== undefined) {
            program.setUniform(ShaderElement.member230, tint);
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
        program.setUniform(ShaderElement.uTime, time);
        program.setUniform(ShaderElement.member231, this.flowVelocity);
        program.setUniform(ShaderElement.member232, this.patch.material.waveAmplitude);
        program.setUniform(ShaderElement.member243, this.patch.material.wavelength / (Math.PI * 2));
        program.setUniform(ShaderElement.member233, this.patch.material.baseRgba / 256);
        program.setUniform(ShaderElement.member234, this.patch.gridSize);
        program.setUniform(ShaderElement.member238, this.patch.material.edgeFadeDistance);
        program.setUniform(ShaderElement.member239, this.patch.material.opacityDepth);
        program.setUniform(ShaderElement.member244, this.patch.material.waveDepth);
        program.setUniform(ShaderElement.member240, this.patch.material.foamDepth);
        program.setUniform(ShaderElement.member241, this.foamColour);
        if (effectList.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || effectList.isEnabled(EffectType.REFLECTION)) {
            program.setUniform(ShaderElement.member245, this.patch.material.normalStrength);
        } else {
            program.setUniform(ShaderElement.member246, this.patch.material.normalStrength);
        }
        program.setUniform(ShaderElement.member253, this.patch.material.heightOffset);
        program.setUniform(ShaderElement.uSpecularShininess, this.patch.material.specularShininess);
        program.setUniform(ShaderElement.uSunColour, this.patch.material.sunColour);
        if (effectList.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let H = 1 - Math.abs(ReflectionManager.member1182() - this.patch.origin[1]) / 256;
            if (H < 0) {
                H = 0;
            } else if (H > 0) {
                H = 1;
            }
            program.setUniform(ShaderElement.member254, H * ReflectionManager.member1184());
        }
        program.setUniform(ShaderElement.member242, this.patch.material.reflectionStrength);
        program.setUniform(ShaderElement.member247, this.patch.material.fresnelBias);
        program.setUniform(ShaderElement.member248, this.member2297(time));
        this.waterColour[0] = ((this.patch.material.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.patch.material.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.patch.material.waterColour & 255) / 255;
        program.setUniform(ShaderElement.member210, this.waterColour);
        program.setUniform(ShaderElement.member211, this.patch.material.colourEndDistance);
        program.setUniform(ShaderElement.member212, this.patch.material.colourStartDistance);
        if (this.primaryTextureParams !== undefined) {
            program.setUniform(ShaderElement.member235, this.primaryTextureParams);
        }
        if (this.secondaryTextureParams !== undefined) {
            program.setUniform(ShaderElement.member236, this.secondaryTextureParams);
        }
        if (this.foamTextureParams !== undefined) {
            if (this.patch.material.foamMaterialScale !== 0) {
                this.foamTextureParams[3] = 1 / this.patch.material.foamMaterialScale;
            }
            program.setUniform(ShaderElement.member237, this.foamTextureParams);
        }
        if (this.blendMaskParams !== undefined) {
            program.setUniform(ShaderElement.member249, this.blendMaskParams);
        }
        program.setUniform(ShaderElement.member147, this.patch.flowRotation);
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

    member2297(time: number) {
        if (this.blendDuration === 0 || this.secondaryNormalMaterial === undefined) {
            return 0;
        }
        let q = time % (2 * this.blendDuration);
        if (q > this.blendDuration) {
            q = 2 * this.blendDuration - q;
        }
        return q / this.blendDuration;
    }

    serialize(): SerializedWaterPatch {
        return {
            hasVisibleSurface: this.hasVisibleSurface,
            patch: this.patch,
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
                for (const q in this.member1573) {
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
    member2286: WaterPatchRenderer | undefined;
    pointLightEffect: { member990(lights: PointLightList): void } | undefined;
    member2287: PointLightList | undefined;
    member1938: number | undefined;
    member441: ViewTransforms | undefined;
    member1610: Float32Array | undefined;
    member1611: Float32Array | undefined;
    member1612: Float32Array | undefined;

    constructor() {
        super();
        this.shaderTypeID = ShaderType.WATER.id;
    }

    execute() {
        this.pointLightEffect.member990(this.member2287);
        this.member2286.member1630(this.member1938, this.member441, this.member1610, this.member1611, this.member1612);
    }
}
function createWaterDrawCommand() {
    return new WaterDrawCommand();
}

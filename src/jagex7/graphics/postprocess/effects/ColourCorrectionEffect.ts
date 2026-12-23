// 858 f.dvr, g.fuo, bootstrap.bps (module 117)
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { RT7Core } from '../../runetek7/RT7Core';
import { Effect, type EffectTransition, type EffectParameters } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { LRUCache } from '../../../datastructure/LRUCache';
import { mat4 } from '../../../glMatrix/mat4';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class ColourCorrectionEffect extends Effect {
    private readonly gl: typeof RT7Core;
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;

    private currentTime = 0;

    private readonly cachedRemaps = new LRUCache<Texture2D>({
        cacheSize: 12,
        cacheAddListener(A) {
            A.incRefCount();
        },
        cacheRemoveListener(A) {
            A.decRefCount();
        }
    });
    private readonly defaultSettings = [
        [-1, 0],
        [-1, 0],
        [-1, 0]
    ];
    private readonly transition: EffectTransition<number[][]> = {
        current: this.defaultSettings,
        startTime: -1,
        start: this.defaultSettings,
        endTime: -1,
        target: this.defaultSettings
    };

    private width = -1;
    private height = -1;
    private projectionMatrix: Float32Array<ArrayBuffer> | null = null;

    private readonly canvasProjection: null = null;

    private screenQuad: ScreenQuad | undefined;
    private viewportQuad: ScreenQuad | undefined;

    constructor(client: EffectParameters & { js5ResourceProvider: typeof Js5ResourceProvider }) {
        super({
            member526: EffectId.member503
        });
        this.gl = client.rt7Core;
        this.js5ResourceProvider = client.js5ResourceProvider;
    }

    setColourRemaps(spriteIds: ArrayLike<number>, weights: ArrayLike<number>, duration: number) {
        this.setTransition(
            this.transition,
            [
                [spriteIds[0], weights[0]],
                [spriteIds[1], weights[1]],
                [spriteIds[2], weights[2]]
            ],
            duration
        );
    }

    mainLogic(time: number) {
        this.currentTime = time;
        this.updateTransition(this.transition, this.currentTime);
        this.cachedRemaps.clean(100);
    }

    enableInner() {}

    disableInner() {
        if (this.screenQuad !== undefined) {
            this.screenQuad.member497();
            this.screenQuad = undefined;
        }
        if (this.viewportQuad !== undefined) {
            this.viewportQuad.member497();
            this.viewportQuad = undefined;
        }
    }

    clearInner() {}

    member583() {}

    isNeutralInner() {
        const A = this.transition.current;
        if (A[0][0] !== -1 || A[1][0] !== -1 || A[2][0] !== -1) {
            return false;
        }
        if (A[0][1] !== 0 || A[1][1] !== 0 || A[2][1] !== 0) {
            return false;
        }
        return true;
    }

    perform(sourceTexture: Texture2D, destination: Framebuffer | null, sourceRect?: NumericArray, destinationRect?: NumericArray) {
        let L: number;
        let O: Texture2D | null;

        const width = sourceTexture.getWidth();
        const height = sourceTexture.getHeight();
        this.resize(width, height);
        this.gl.enableDepth();
        const colourRemaps = this.transition.current;
        let program = null;
        if (colourRemaps[2][0] > -1) {
            program = ShaderManager.getShader(ShaderType.COLOUR_REMAPS_3.id, undefined);
        } else if (colourRemaps[1][0] > -1) {
            program = ShaderManager.getShader(ShaderType.COLOUR_REMAPS_2.id, undefined);
        } else {
            program = ShaderManager.getShader(ShaderType.COLOUR_REMAPS_1.id, undefined);
        }
        ShaderManager.bindShader(program, true);
        L = this.gl.bindTexture(TextureUnits.member539, sourceTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), L);
        if (colourRemaps[0][0] > -1) {
            O = this.getRemapTexture(colourRemaps[0][0]);
            if (O !== null) {
                L = this.gl.bindTexture(TextureUnits.COLOUR_REMAP_1, O.getTextureId(), this.gl.gl.TEXTURE_2D);
                this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.sColourRemapTex1.id), L);
            }
        }
        if (colourRemaps[1][0] > -1) {
            O = this.getRemapTexture(colourRemaps[1][0]);
            if (O !== null) {
                L = this.gl.bindTexture(TextureUnits.COLOUR_REMAP_2, O.getTextureId(), this.gl.gl.TEXTURE_2D);
                this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.sColourRemapTex2.id), L);
            }
        }
        if (colourRemaps[2][0] > -1) {
            O = this.getRemapTexture(colourRemaps[2][0]);
            if (O !== null) {
                L = this.gl.bindTexture(TextureUnits.COLOUR_REMAP_3, O.getTextureId(), this.gl.gl.TEXTURE_2D);
                this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.sColourRemapTex3.id), L);
            }
        }
        const totalWeight = 1 - (colourRemaps[0][1] + colourRemaps[1][1] + colourRemaps[2][1]);
        this.gl.gl.uniform4f(
            program.getUniformLocation(ShaderElement.uColourRemapWeightings.id),
            totalWeight,
            colourRemaps[0][1],
            colourRemaps[1][1],
            colourRemaps[2][1]
        );
        this.gl.bindOnscreenFramebuffer(destination);
        const canvasWidth = this.gl.getCanvasWidth();
        const canvasHeight = this.gl.getCanvasHeight();
        this.gl.setViewport(0, 0, canvasWidth, canvasHeight);
        let Q = this.projectionMatrix;
        if (destinationRect !== undefined) {
            if (this.viewportQuad === undefined) {
                this.viewportQuad = new ScreenQuad(this.gl);
            }
            destinationRect[1] = canvasHeight - (destinationRect[1] + destinationRect[3]);

            if (
                sourceRect !== undefined &&
                (sourceRect[0] !== 0 || sourceRect[1] !== 0 || sourceRect[2] !== width || sourceRect[3] !== height)
            ) {
                sourceRect[1] = height - (sourceRect[1] + sourceRect[3]);
                const K = sourceRect[0] / width;
                const J = sourceRect[1] / height;
                const H = (sourceRect[0] + sourceRect[2]) / width;
                const F = (sourceRect[1] + sourceRect[3]) / height;
                this.viewportQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3], K, J, H, F);
            } else {
                this.viewportQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3]);
            }
            this.viewportQuad.bind();
            Q = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, this.canvasProjection);
        } else {
            this.screenQuad.bind();
        }
        this.gl.setBlendState(false);
        this.gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, Q);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, this.gl.gl.FLOAT, false, 16, 0);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, this.gl.gl.FLOAT, false, 16, 8);
        this.gl.gl.drawElements(this.gl.gl.TRIANGLES, 6, this.gl.gl.UNSIGNED_SHORT, 0);
        this.gl.disableDepth();
    }

    private setTransition(state: EffectTransition<number[][]>, target: number[][], duration: number) {
        if (duration < 1 || this.sameRemaps(state.current, target)) {
            state.current = target;
            state.endTime = -1;
        } else {
            state.start = state.current.slice(0);
            state.startTime = this.currentTime;
            state.target = target;
            state.endTime = this.currentTime + duration;
        }
    }

    private sameRemaps(left: number[][], right: number[][]) {
        return !(
            left[0][0] !== right[0][0] ||
            left[0][1] !== right[0][1] ||
            left[1][0] !== right[1][0] ||
            left[1][1] !== right[1][1] ||
            left[2][0] !== right[2][0] ||
            left[2][1] !== right[2][1]
        );
    }

    private updateTransition(state: EffectTransition<number[][]>, time: number) {
        if (state.endTime < 0) {
            return false;
        }
        if (time >= state.endTime || state.endTime <= state.startTime) {
            state.current = state.target;
            state.endTime = -1;
            return true;
        }
        const fraction = Math.max(0, (time - state.startTime) / (state.endTime - state.startTime));
        const weights = new Map<number, number>();
        function add(tables: number[][], scale: number) {
            for (const [id, weight] of tables) {
                if (id >= 0) {
                    weights.set(id, (weights.get(id) ?? 0) + weight * scale);
                }
            }
        }
        add(state.start, 1 - fraction);
        add(state.target, fraction);
        const blended = Array.from(weights);
        if (blended.length > 3) {
            const total = blended.reduce((sum, pair) => sum + pair[1], 0);
            blended.sort((a, b) => b[1] - a[1]);
            blended.length = 3;
            const kept = blended.reduce((sum, pair) => sum + pair[1], 0);
            if (kept > 0) {
                for (const pair of blended) {
                    pair[1] *= total / kept;
                }
            }
        }
        while (blended.length < 3) {
            blended.push([-1, 0]);
        }
        state.current = blended;
        return true;
    }

    private resize(targetWidth: number, targetHeight: number) {
        const B = targetWidth;
        const A = targetHeight;
        if (this.width !== B || this.height !== A) {
            this.width = B;
            this.height = A;
            this.projectionMatrix = mat4.ortho(0, this.width, 0, this.height, 0.1, 5000, this.projectionMatrix);
            if (this.screenQuad === undefined) {
                this.screenQuad = new ScreenQuad(this.gl);
            }
            this.screenQuad.set(0, 0, this.width, this.height);
        } else if (this.screenQuad === undefined) {
            this.screenQuad = new ScreenQuad(this.gl);
            this.screenQuad.set(0, 0, this.width, this.height);
        }
    }

    private getRemapTexture(spriteId: number) {
        if (spriteId === -1) {
            return null;
        }
        const A = this.cachedRemaps.find(spriteId);
        if (A !== null) {
            return A;
        }
        let file = this.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (file === undefined) {
            return null;
        }
        if (file === null) {
            return null;
        }
        let D = RAWDecoder.loadSprite(file);
        const texture = new Texture2D(this.gl, D.getWidth(), D.getHeight(), D.getRGBA(), false, true, false);
        D = null;
        file = null;
        if (texture === null) {
            return null;
        }
        texture.uploadState();
        this.cachedRemaps.put(texture, 1, spriteId);
        return texture;
    }
}

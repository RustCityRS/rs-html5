// 858 bootstrap.blr (module 393)
import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { MapSquare } from './MapSquare';
import type { World } from '../World';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { ViewTransforms } from '../../../../graphics/view/ViewTransforms';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import { mat4 } from '../../../../glMatrix/mat4';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { AABB } from '../../../../math/primitives/AABB';
import { MapConstants } from '../../../../constants/MapConstants';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { DrawCommand } from '../../../../graphics/runetek7/renderer/DrawCommand';
import { ShaderType } from '../../../../graphics/runetek7/materials/shaders/ShaderType';
import { DrawCommandPool } from '../../../../graphics/runetek7/renderer/DrawCommandPool';
import { DrawCommandType } from '../../../../graphics/runetek7/renderer/DrawCommandType';
import { ShaderManager } from '../../../../graphics/runetek7/materials/shaders/ShaderManager';
import { EffectList } from '../../../../graphics/runetek7/effects/EffectList';
import { EffectType } from '../../../../graphics/runetek7/effects/EffectType';
import { TextureUnits } from '../../../../graphics/runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../../../graphics/runetek7/materials/shaders/ShaderElement';

const c = mat4.identity();

export class TerrainImpostor extends Entity {
    readonly rt7Core: typeof RT7Core | undefined;
    readonly squareX: number | undefined;
    readonly squareZ: number | undefined;

    texture: Texture2D | undefined;

    member4577: WebGLBuffer | undefined;

    readonly member4578: number;

    constructor(rt7Core: typeof RT7Core, node: GraphNode, parent: MapSquare, world: World, squareX: number, squareZ: number) {
        super();
        this.world = undefined;
        this.member4578 = 3 * 4 + 2 * 2;
        this.initEntity(node, parent, world, EntityType.TERRAINIMPOSTOR, -1);
        this.rt7Core = rt7Core;
        this.world = world;
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.setAABB(
            AABB.acquire(new Float32Array([0, -5, 0]), new Float32Array([MapConstants.FINE_PER_SQUARE, 5, MapConstants.FINE_PER_SQUARE]))
        );
    }

    destroy() {
        if (this.member4577 !== undefined) {
            this.rt7Core.gl.deleteBuffer(this.member4577);
            this.member4577 = undefined;
        }
    }

    member3408(e: number, h: Float32Array, i: Float32Array, k: Float32Array, g: number) {
        if (this.member4577 === undefined) {
            this.member4579();
        }
        const j = this.member4577 !== undefined;
        this.member4076(j);
        this.member4078(j);
        this.member4072(DrawableSortFlags.FLAG_OPAQUE);
    }

    member4579() {
        const g = this.world.getCurrentWorldMapArea().member4581(this.rt7Core);
        if (g === undefined || g === null) {
            return;
        }
        this.texture = g.texture;
        let h = new ArrayBuffer(this.member4578 * 6);
        let i = new Uint16Array(h);
        let q = new Float32Array(h);
        let r = 0;
        const s = this.squareX * g.member4582;
        const n = this.squareZ * g.member4583;
        const j = s + g.member4582;
        const u = n + g.member4583;
        const e = 0;
        const m = 0;
        const k = MapConstants.FINE_PER_SQUARE;
        const t = MapConstants.FINE_PER_SQUARE;
        const o = -1;
        q[r++] = e;
        q[r++] = o;
        q[r++] = m;
        i[r * 2] = s;
        i[r * 2 + 1] = n;
        r++;
        q[r++] = k;
        q[r++] = o;
        q[r++] = t;
        i[r * 2] = j;
        i[r * 2 + 1] = u;
        r++;
        q[r++] = e;
        q[r++] = o;
        q[r++] = t;
        i[r * 2] = s;
        i[r * 2 + 1] = u;
        r++;
        q[r++] = e;
        q[r++] = o;
        q[r++] = m;
        i[r * 2] = s;
        i[r * 2 + 1] = n;
        r++;
        q[r++] = k;
        q[r++] = o;
        q[r++] = m;
        i[r * 2] = j;
        i[r * 2 + 1] = n;
        r++;
        q[r++] = k;
        q[r++] = o;
        q[r++] = t;
        i[r * 2] = j;
        i[r * 2 + 1] = u;
        r++;
        this.member4577 = this.rt7Core.gl.createBuffer();
        this.rt7Core.gl.bindBuffer(this.rt7Core.gl.ARRAY_BUFFER, this.member4577);
        this.rt7Core.gl.bufferData(this.rt7Core.gl.ARRAY_BUFFER, h, this.rt7Core.gl.STATIC_DRAW);
        h = undefined;
        i = undefined;
        q = undefined;
    }

    gatherDrawCommands(k: DrawableQueueManager, j: ViewTransforms, i: Float32Array, h: number, g: number) {
        const e = DrawCommandPool.allocate(DrawCommandType.TERRAIN_IMPOSTER, d);
        e.drawEyeDepth = k.drawEyeDepth;
        e.terrainImpostor = this;
        e.member441 = j;
        e.member4585 = i;
        e.member4586 = h;
        e.alphaMode = g;
        k.append(e);
    }

    mainDraw(i: ViewTransforms, h: Float32Array, g: number, e: number) {
        this.rt7Core.setBlendState(true);
        const program = ShaderManager.getShader(ShaderType.member409.id, new EffectList([EffectType.TEXTURE_ATLAS]));
        ShaderManager.bindShader(program, true);
        this.rt7Core.gl.bindBuffer(this.rt7Core.gl.ARRAY_BUFFER, this.member4577);
        const j = this.rt7Core.bindTexture(TextureUnits.member393, this.texture.getTextureId(), this.rt7Core.gl.TEXTURE_2D);
        this.rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.member159.id), j);
        mat4.multiply(i.viewMatrix, h, c);
        mat4.multiply(i.projectionMatrix, c, c);
        this.rt7Core.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, c);
        this.rt7Core.gl.vertexAttribPointer(
            program.getAttributeLocation(ShaderElement.aVertexPosition.id),
            3,
            this.rt7Core.gl.FLOAT,
            false,
            this.member4578,
            0
        );
        this.rt7Core.gl.vertexAttribPointer(
            program.getAttributeLocation(ShaderElement.uTextureAtlas.id),
            2,
            this.rt7Core.gl.SHORT,
            false,
            this.member4578,
            12
        );
        this.rt7Core.gl.drawArrays(this.rt7Core.polygonMode, 0, 6);
        this.rt7Core.incrementActiveBatchesCount();
        this.rt7Core.incrementTrianglesCount(2);
        this.rt7Core.member587();
    }
}

class TerrainImpostorDrawCommand extends DrawCommand {
    terrainImpostor: TerrainImpostor | undefined;
    member441: ViewTransforms | undefined;
    member4585: Float32Array | undefined;
    member4586: number | undefined;
    alphaMode: number | undefined;

    constructor() {
        super();
        this.shaderTypeID = ShaderType.TERRAIN.id;
    }

    execute() {
        this.terrainImpostor.mainDraw(this.member441, this.member4585, this.member4586, this.alphaMode);
    }
}
function d() {
    return new TerrainImpostorDrawCommand();
}

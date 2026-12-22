// 858 bootstrap.blr (module 393)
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
    declare rt7Core: any;
    declare squareX: any;
    declare squareZ: any;
    declare texture: any;
    declare world: any;
    declare member4577: any;
    declare member4578: any;
    constructor(rt7Core, node, parent, world, squareX, squareZ) {
        super();
        this.rt7Core = undefined;
        this.squareX = undefined;
        this.squareZ = undefined;
        this.texture = undefined;
        this.world = undefined;
        this.member4577 = undefined;
        this.member4578 = 3 * 4 + 2 * 2;
        if (
            rt7Core !== undefined &&
            node !== undefined &&
            parent !== undefined &&
            world !== undefined &&
            squareX !== undefined &&
            squareZ !== undefined
        ) {
            this.initEntity(node, parent, world, EntityType.TERRAINIMPOSTOR, -1);
            this.rt7Core = rt7Core;
            this.world = world;
            this.squareX = squareX;
            this.squareZ = squareZ;
            this.setAABB(
                AABB(new Float32Array([0, -5, 0]), new Float32Array([MapConstants.FINE_PER_SQUARE, 5, MapConstants.FINE_PER_SQUARE]))
            );
        } else {
            throw new Error('923 ');
        }
    }
    destroy() {
        if (this.member4577 !== undefined) {
            this.rt7Core.gl.deleteBuffer(this.member4577);
            this.member4577 = undefined;
        }
    }
    member3408(e, h, i, k, g) {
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
    gatherDrawCommands(k, j, i, h, g) {
        const e = DrawCommandPool.allocate(DrawCommandType.TERRAIN_IMPOSTER, d);
        e.drawEyeDepth = k.drawEyeDepth;
        e.terrainImpostor = this;
        e.member441 = j;
        e.member4585 = i;
        e.member4586 = h;
        e.alphaMode = g;
        k.append(e);
    }
    mainDraw(i, h, g, e) {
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
    declare shaderTypeID: any;
    declare terrainImpostor: any;
    declare member441: any;
    declare member4585: any;
    declare member4586: any;
    declare alphaMode: any;
    constructor() {
        super();
        this.shaderTypeID = ShaderType.TERRAIN.id;
        this.terrainImpostor = undefined;
        this.member441 = undefined;
        this.member4585 = undefined;
        this.member4586 = undefined;
        this.alphaMode = undefined;
    }
    execute() {
        this.terrainImpostor.mainDraw(this.member441, this.member4585, this.member4586, this.alphaMode);
    }
}
var d = function () {
    return new TerrainImpostorDrawCommand();
};

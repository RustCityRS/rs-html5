// 858 bootstrap.bji (module 601)
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { ViewCamera } from '../../../graphics/view/ViewCamera';
import { mat3 } from '../../../glMatrix/mat3';
import { IfModel } from '../../../game/runetek5/config/iftype/components/IfModel';
import { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { StringTools } from '../../../core/stringtools/StringTools';
import { MapConstants } from '../../../constants/MapConstants';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AABB } from '../../../math/primitives/AABB';

const viewTransforms = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
const e = vec3.create();
const a = new ViewCamera();
const c = mat3.identity();
const i = mat4.create();
const g = mat4.identity();
let b: EffectState | undefined = undefined;

export class ClientModel extends IfModel {
    setModelLighting(client: typeof Client, r: number, o: number, m: number, q: number[], n: Float32Array, k: number) {
        if (b === undefined) {
            b = new EffectState({
                rt7Core: client.rt7Core,
                js5ResourceProvider: client.js5ResourceProvider
            });
            b.member1008([0, 0, 0, 0], 0);
        }
        b.member1009([r * q[0], r * q[1], r * q[2]], 0);
        b.member1010([o * q[0], o * q[1], o * q[2]], 0);
        b.member1011([m * q[0], m * q[1], m * q[2]], 0);
        b.member1012(n, 0);
    }

    resetModelLighting() {
        b = undefined;
    }

    drawComponent(L: typeof InterfaceManager, client: typeof Client, q: number, m: number) {
        let k: PlayerEntity | undefined;

        if (b === undefined) {
            b = new EffectState({
                rt7Core: client.rt7Core,
                js5ResourceProvider: client.js5ResourceProvider
            });
            b.member1008([0, 0, 0, 0], 0);
            b.member1009([1, 1, 1], 0);
            b.member1010([1, 1, 1], 0);
            b.member1012([-50, 10, -50], 0);
        }

        const userDetails = client.getUserDetails();
        if (userDetails !== undefined) {
            const player = userDetails.getPlayer();
            if (player !== undefined) {
                player.member7019();
            }
        }
        const u = this.getModelType();
        if (
            u === ComponentModelType.PLAYER_BODY ||
            u === ComponentModelType.PLAYER_HEAD ||
            u === ComponentModelType.PLAYER_HEAD_IGNORE_WORN
        ) {
            if (this.getModelId() === -1) {
                k = client.getUserDetails().getPlayer();
            } else if (this.getModelId() < -1) {
                k = client.getPlayerPreview(this.getModelId());
            } else {
                k = client.playerList.getPlayer(this.getModelId());
                if (
                    userDetails === undefined ||
                    (this.getModelId() !== userDetails.getSlotID() && StringTools.hash32(k.getUnfilteredName()) !== this.getModelExtraId())
                ) {
                    return;
                }
            }
            if (k === undefined || k === null) {
                return;
            }
            k.member7019();
        }
        const G = this.getModelRT7(client.rt7Core, client.assetBuilder, client.inventoryManager, k, client.gameStateManager.getGameCycle());
        if (G === null || G === undefined) {
            return;
        }
        let y = 0;
        if (this.getObjId() !== -1) {
            y = +G.getAABB().getMaxPoint()[1] >> 1;
        }
        let K = 512,
            J = 512;
        if (this.getModelWidth() > 0) {
            K = (this.getCurrentWidth() << 9) / this.getModelWidth();
        }
        if (this.getModelHeight() > 0) {
            J = (this.getCurrentHeight() << 9) / this.getModelHeight();
        }
        const D = client.rt7Core.clipRectRight - client.rt7Core.cliprectLeft;
        const I = client.rt7Core.clipRectBottom - client.rt7Core.clipRectTop;
        let C = q + Math.floor(this.getCurrentWidth() / 2) - client.rt7Core.cliprectLeft;
        let B = m + Math.floor(this.getCurrentHeight() / 2) - client.rt7Core.clipRectTop;
        const s = this.getModelOrigin();
        if (!this.member7410()) {
            C += (s[0] * K) >> 9;
            B += (s[1] * J) >> 9;
        }
        let j = this.getModelZoom();
        if (!this.member7410()) {
            j <<= MapConstants.TILE_BITS_SCALE;
        }
        client.rt7Core.guiManager.member1630();
        client.rt7Core.disableDepth();
        L.member9092(D, I, b);
        if (this.member7399()) {
            client.rt7Core.disableDepthMask();
        }
        const o = this.getModelAngles();
        if (this.member7410()) {
            mat4.translate(g, s, i);
            mat4.rotateX(i, AngleConversion.normaliseAngle(o[0]));
            mat4.rotateY(i, AngleConversion.normaliseAngle(o[1]));
            mat4.rotateZ(i, AngleConversion.normaliseAngle(o[2]));
        } else {
            const E = this.getModelOffsets();
            const x = E[1] << MapConstants.TILE_BITS_SCALE;
            e[0] = E[0] << MapConstants.TILE_BITS_SCALE;
            e[1] = -(x + y);
            e[2] = x;
            mat4.rotateX(g, -AngleConversion.member4656(o[0]), i);
            mat4.translate(i, e);
            mat4.rotateY(i, AngleConversion.member4656(o[1]));
            mat4.rotateZ(i, AngleConversion.member4656(o[2]));
            i[14] += j;
        }
        const A = AABB.acquire(G.getAABB());
        A.transform(i);
        let v = A.getMinPoint()[2],
            z = A.getMaxPoint()[2];
        z += this.getModelZoom();
        v -= this.getModelZoom();
        if (this.isOrthographic()) {
            mat4.member357(C, B, K, J, v, z, D, I, j, viewTransforms.projectionMatrix);
        } else {
            mat4.member356(C, B, K, J, v, z, D, I, viewTransforms.projectionMatrix);
        }
        a.getViewMatrix(viewTransforms.viewMatrix);
        a.getViewDirection(viewTransforms.member3435);
        viewTransforms.member3437();
        G.member1630(
            client.gameStateManager.getGameCycle(),
            viewTransforms,
            i,
            c,
            this.member4335(client.gameStateManager.getGameCycle()),
            false,
            undefined
        );
        this.member4336(i, viewTransforms);
        client.rt7Core.enableDepth();
        const n = L.member9093();
        client.rt7Core.guiManager.member3594(
            client.rt7Core.cliprectLeft,
            client.rt7Core.clipRectTop,
            n.width,
            n.height,
            4294967295,
            0,
            1 - n.member496,
            n.member495,
            1,
            n.texture,
            false
        );
        client.rt7Core.guiManager.member1630();
    }
}

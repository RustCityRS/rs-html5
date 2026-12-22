// 858 f.ebb, g.elr, bootstrap.is (module 50)
import { mat4 } from '../../../glMatrix/mat4';
const AnimationConstantsEntries = {
    member358: 400,
    member359: 400,
    member360: 400,
    MAX_BONECOUNT: 56,
    MAX_LABELCOUNT: 32,
    MAX_BILLBOARDLABELCOUNT: 10,
    member364: mat4.identity(),
    member365: new Float32Array(4),
    member366: 8,
    member367: new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]),
    member368: 0,
    member369: 1,
    member370: 2,
    member371: 0,
    member372: 1,
    member373: 2,
    member374: 0,
    member375: 1,
    member376: 2,
    member377: 3
};
export const AnimationConstants = AnimationConstantsEntries as typeof AnimationConstantsEntries & {
    member378: Float32Array;
    boneMatrixBuffer: Float32Array;
    member380: Float32Array;
    member381: Float32Array;
    member382: Uint8Array;
    member383: Uint8Array;
    member384: Uint8Array;
};
AnimationConstants.member378 = new Float32Array(12);
AnimationConstants.member378[0] = 1;
AnimationConstants.member378[4] = 1;
AnimationConstants.member378[8] = 1;
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.member358 * 12);
for (var a = 0; a < AnimationConstants.member358; a++) {
    AnimationConstants.boneMatrixBuffer[a * 12] = 1;
    AnimationConstants.boneMatrixBuffer[a * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[a * 12 + 8] = 1;
}
AnimationConstants.member380 = new Float32Array(AnimationConstants.member359 * 4);
AnimationConstants.member381 = new Float32Array(AnimationConstants.member360 * AnimationConstants.member366);
for (var a = 0; a < AnimationConstants.member360; a++) {
    AnimationConstants.member381[a * AnimationConstants.member366 + 2] = 1;
    AnimationConstants.member381[a * AnimationConstants.member366 + 3] = 1;
}
AnimationConstants.member382 = new Uint8Array(AnimationConstants.member358);
AnimationConstants.member383 = new Uint8Array(AnimationConstants.member359);
AnimationConstants.member384 = new Uint8Array(AnimationConstants.member360);

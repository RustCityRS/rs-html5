// 858 f.ebb, g.elr, bootstrap.is (module 50)
import { mat4 } from '../../../glMatrix/mat4';

const boneCapacity = 400;
const labelCapacity = 400;
const billboardLabelCapacity = 400;
const billboardStride = 8;
const identityBoneMatrix = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
const boneMatrixBuffer = new Float32Array(boneCapacity * 12);
for (let offset = 0; offset < boneMatrixBuffer.length; offset += 12) {
    boneMatrixBuffer.set(identityBoneMatrix, offset);
}
const billboardTransforms = new Float32Array(billboardLabelCapacity * billboardStride);
for (let offset = 0; offset < billboardTransforms.length; offset += billboardStride) {
    billboardTransforms[offset + 2] = 1;
    billboardTransforms[offset + 3] = 1;
}

export const AnimationConstants = {
    member358: boneCapacity,
    member359: labelCapacity,
    member360: billboardLabelCapacity,
    MAX_BONECOUNT: 56,
    MAX_LABELCOUNT: 32,
    MAX_BILLBOARDLABELCOUNT: 10,
    member364: mat4.identity(),
    member365: new Float32Array(4),
    member366: billboardStride,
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
    member377: 3,
    member378: identityBoneMatrix,
    boneMatrixBuffer,
    member380: new Float32Array(labelCapacity * 4),
    member381: billboardTransforms,
    member382: new Uint8Array(boneCapacity),
    member383: new Uint8Array(labelCapacity),
    member384: new Uint8Array(billboardLabelCapacity)
};

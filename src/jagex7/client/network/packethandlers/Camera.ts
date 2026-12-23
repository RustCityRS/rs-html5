// 858 bootstrap.ua (module 728)
import { client } from '../PacketContext';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { OldShake } from '../../../game/runetek5/camera/effects/OldShake';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { quat4 } from '../../../glMatrix/quat4';

const rotation = quat4.create();
const start = new Float64Array(3);

function cameraUpdate(packet: Packet, size: number): void {
    client.mainLogicManager.getScriptedCamera().decode(packet, size, client);
    client.transmissionManager.setCameraUpdateTransmitted();
}

function enableCamera(packet: Packet): void {
    client.mainLogicManager.member8955(packet.g1() === 1);
}

function resetCamera(): void {
    client.mainLogicManager.member7727(client.gameStateManager.getGraphicsDefaults().useClientCamera);
    client.delayedStateChange.incrementVerifyID();
}

function forceAngle(packet: Packet): void {
    const yaw = packet.g2_alt1();
    const pitch = packet.g2_alt1();
    CameraHelpers.buildRotation(pitch, yaw, 0, rotation);
    client.mainLogicManager.getFollowCamera().setRotationQuat(rotation);
    client.delayedStateChange.incrementVerifyID();
}

function moveTo(packet: Packet): boolean | void {
    const logic = client.mainLogicManager;
    const origin = logic.getWorldOrigin();
    const z = (packet.g1_alt3() + origin.z) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const x = (packet.g1_alt1() + origin.x) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const height = packet.g2_alt2() << MapConstants.TILE_BITS_SCALE;
    const speed = packet.g1();
    const acceleration = packet.g1_alt1();
    const ground = logic.member8967(x, z);
    if (ground === -1) {
        return true;
    }

    const usingCamera2 = logic.member8951();
    logic.getActiveCamera().getCameraPosition(start);
    if (usingCamera2) {
        logic.member8955(false);
    }
    logic.getFollowCamera().moveTo(x, z, height + ground, speed, acceleration, true, start);
    if (usingCamera2) {
        logic.getScriptedCamera().getLookatPosition(start);
        logic.getFollowCamera().lookAt(start[0], start[2], start[1], speed, CameraHelpers.INSTANT_ACCELERATION, true, start);
    }
    client.delayedStateChange.incrementVerifyID();
}

function lookAt(packet: Packet): boolean | void {
    const logic = client.mainLogicManager;
    const origin = logic.getWorldOrigin();
    const z = (packet.g1_alt3() + origin.z) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const x = (packet.g1_alt2() + origin.x) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const height = packet.g2_alt3() << MapConstants.TILE_BITS_SCALE;
    const speed = packet.g1_alt2();
    const acceleration = packet.g1_alt3();
    const ground = logic.member8967(x, z);
    if (ground === -1) {
        return true;
    }

    const usingCamera2 = logic.member8951();
    logic.getActiveCamera().getLookatPosition(start);
    if (usingCamera2) {
        logic.member8955(false);
    }
    logic.getFollowCamera().lookAt(x, z, height + ground, speed, acceleration, true, start);
    if (usingCamera2) {
        logic.getScriptedCamera().getCameraPosition(start);
        logic.getFollowCamera().moveTo(start[0], start[2], start[1], speed, CameraHelpers.INSTANT_ACCELERATION, true, start);
    }
    client.delayedStateChange.incrementVerifyID();
}

function smoothReset(): void {
    if (client.gameStateManager.getGraphicsDefaults().useClientCamera) {
        client.mainLogicManager.member8957();
    } else {
        const camera = client.mainLogicManager.getFollowCamera();
        if (!camera.ready()) {
            return;
        }
        camera.transitionToFollow(client.getUserDetails().getPlayer(), client.gameStateManager.getGameCycle());
    }
    client.delayedStateChange.incrementVerifyID();
}

function shake(packet: Packet): void {
    const position = packet.g2();
    const frequency = packet.g1();
    const mode = packet.g1_alt2();
    const random = packet.g1_alt1();
    const amplitude = packet.g1_alt1();
    const effect = new OldShake({
        mode: mode,
        random,
        amplitude: amplitude,
        frequency: frequency,
        position
    });
    client.mainLogicManager.getFollowCamera().addEffect(effect);
    client.delayedStateChange.incrementVerifyID();
}

function removeRoof(packet: Packet): void {
    client.mainLogicManager.member3930(packet.g4s_alt3() !== -1);
    client.delayedStateChange.incrementVerifyID();
}

ServerProt.CAMERA_UPDATE.handler = cameraUpdate;
ServerProt.CAM2_ENABLE.handler = enableCamera;
ServerProt.CAM_RESET.handler = resetCamera;
ServerProt.CAM_FORCEANGLE.handler = forceAngle;
ServerProt.CAM_MOVETO.handler = moveTo;
ServerProt.CAM_LOOKAT.handler = lookAt;
ServerProt.CAM_SMOOTHRESET.handler = smoothReset;
ServerProt.CAM_SHAKE.handler = shake;
ServerProt.CAM_REMOVEROOF.handler = removeRoof;

import { Client } from '../Client';
import { BufferHeap } from '../jagex7/core/memory/BufferHeap';
import { GameShell } from '../jagex7/framework/baseapp/GameShell';

BufferHeap.method_21(0xa00000);
GameShell.method_21(
    831,
    1,
    Client.method_21,
    Client.method_434,
    Client.mainDraw,
    Client.method_3866,
    Client.method_4019,
    'canvasContainer',
    'client',
    true,
    Client.method_4023
);

// 831 obf: bootstrap.Bootstrap
export const Bootstrap = undefined;

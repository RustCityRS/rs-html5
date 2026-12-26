import { Client } from '../Client';
import { BufferHeap } from '../jagex7/core/memory/BufferHeap';
import { GameShell } from '../jagex7/framework/baseapp/GameShell';

BufferHeap.method_1(0xa00000);
GameShell.method_1(
    855,
    1,
    Client.method_1,
    Client.method_124,
    Client.mainDraw,
    Client.method_4004,
    Client.method_3854,
    'canvasContainer',
    'client',
    true,
    Client.method_4022
);

// 855 obf: bootstrap.Bootstrap
export const Bootstrap = undefined;

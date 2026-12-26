import { Client } from '../Client';
import { BufferHeap } from '../jagex7/core/memory/BufferHeap';
import { GameShell } from '../jagex7/framework/baseapp/GameShell';

BufferHeap.method_7(0xa00000);
GameShell.method_7(
    858,
    1,
    Client.method_7,
    Client.mainLogic,
    Client.mainDraw,
    Client.method_2797,
    Client.method_2609,
    'canvasContainer',
    'client',
    true,
    Client.method_2836
);

// 858 obf: bootstrap.Bootstrap
export const Bootstrap = undefined;

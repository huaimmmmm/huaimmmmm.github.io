---
title: 嵌入式远程调度机器人
description: Linux 网关与 MCU 协同调度，集成 BLE 配网、TCP 指令、底盘控制和 OpenMV 视觉引导。
date: 2026-12-27
repoURL: https://github.com/huaimmmmm/Embedded-Dispatch-Robot
---

基于 LicheeRV Nano W、SR5E1E3 与 OpenMV 的移动机器人项目，将网络接入、远程任务调度、运动控制和视觉处理分配到各自的硬件模块。

## 系统分工

- **嵌入式 Linux**　运行 TCP 任务网关与 BLE 配网服务，通过 Unix Domain Socket 协调网络切换。
- **MCU 主控**　处理目标坐标、导航、轮速 PID 控制、任务状态与停车确认。
- **OpenMV 视觉**　处理近场红色目标跟踪、距离估算与离线 LBP 人脸比对。

## 任务流程

电脑通过 TCP 下发目标坐标，网关检查就绪状态并向主控发送指令。主控执行导航与底盘闭环控制，进入目标区域后切换到视觉引导，停车后进行核验并回传任务结果。

Linux 与 MCU 共用 C99 串口协议，通过会话标识、请求序号与 CRC-16 校验协调通信。心跳监测、停止处理和终态反馈贯穿任务过程。

项目源码、硬件照片与构建说明见 [GitHub 仓库](https://github.com/huaimmmmm/Embedded-Dispatch-Robot)。

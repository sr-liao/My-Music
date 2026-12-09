# 组件规格索引 · Feature Overview

范围、架构和接口以 [My Music 技术设计](../my-music/tech-design.md) 为基准，需求验收见 [SRS](../SRS.md)。更新于 2026-12-09。

## 组件概览 · Feature Overview

| # | 组件 | 职责 | 依赖 | 优先级 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 1 | [member-identity](member-identity.md) | 邮箱身份与音乐用户会话 | — | P0 | 待评审 |
| 2 | [cloud-integration](cloud-integration.md) | 两家网盘授权、歌曲海及受限媒体访问 | — | P0 | 待评审 |
| 3 | [catalog-import](catalog-import.md) | 共享搜索、播放会话、任务和入库 | member-identity、cloud-integration | P0；任务列表 P1 | 待评审 |
| 4 | [personal-library](personal-library.md) | 收藏、歌单、历史与推荐 | member-identity、catalog-import | P0 | 待评审 |
| 5 | [music-clients](music-clients.md) | Web 和两款原生客户端 | member-identity、catalog-import、personal-library | P0 | 待评审 |
| 6 | [backup-restore](backup-restore.md) | 定时备份、百度上传与独立恢复 | cloud-integration | P0 | 待评审 |

## 执行顺序 · Execution Order

1. **member-identity** 定义和验证会话族、鉴权及账号归属接口。
2. **cloud-integration** 建立授权、媒体读取与上传核对契约，同时验证真实供应商能力。
3. **catalog-import** 接入身份和网盘适配，打通曲库查询、先播、导入及重试。
4. **personal-library** 用曲库引用和播放会话实现本人收藏、歌单、历史与推荐。
5. **music-clients** 接入真实接口后完成桌面和移动 Web、两种原生产品验证。
6. **backup-restore** 使用网盘适配完成备份与独立恢复。第 2 项具备测试环境后可与第 3–5 项并行实施。

**直接依赖图**

```mermaid
flowchart LR
    M["member-identity"] -->|"会话与身份"| C["catalog-import"]
    G["cloud-integration"] -->|"授权、读取、上传"| C
    M -->|"账号归属"| P["personal-library"]
    C -->|"歌曲和会话引用"| P
    M -->|"登录状态"| U["music-clients"]
    C -->|"搜索和播放"| U
    P -->|"个人数据"| U
    G -->|"网盘对象"| B["backup-restore"]
```

## 架构参考 · Architecture Reference

[技术设计 §8 详细设计](../my-music/tech-design.md#8-详细设计--detailed-design) 记录组件接口、跨组件流程和行为约束。原生及 Web 的供应商验证保留在技术设计的待决定事项中。

## 验收入口 · Acceptance

执行各组件的 P0 用例后，按 [技术设计 §3.6](../my-music/tech-design.md#36-验收条件--acceptance-criteria) 和 [SRS §10](../SRS.md#10-验收与变更控制--acceptance-and-change-control) 合并端到端证据。任务列表启用时同时核对对应 P1 用例。

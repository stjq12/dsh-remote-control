# 安装

这个包不需要编译，运行时依赖由 DSH profile 解析。需要 Node.js 24.9 或更高；DSH 0.2.3-alpha.3 自身要求 Node 24.22.3。

已测试的 DSH 版本见 [COMPATIBILITY.md](./COMPATIBILITY.md)。

## 从 GitHub 安装

在 **DSH → 插件 → 添加插件** 输入：

```text
github:stjq12/dsh-remote-control
```

## 本地开发

可以直接填本机绝对路径，例如：

```text
/path/to/dsh-remote-control
```

## 两端都要装

两台电脑安装同一个插件：

- 被控制端打开「本机」页，选择本机已有的 IP 和 1024 以上端口，打开开关，复制凭据。
- 控制端打开「远程」页，填对端地址和凭据，打开开关；页面刷新一次后生效。

Host 侧代码只在 DSH 启动时加载；替换插件后需完全退出 DSH 再启动。

## 卸载

在 **DSH → 插件** 里卸载 `@stjq12/dsh-remote-control`，或移除 profile 里的对应行后重启 DSH。

## 排错

| 现象 | 检查 |
|---|---|
| 没有「远程控制」按钮 | 插件是否已启用；重启 DSH 后看启动日志 |
| 本机开关打开后端口未监听 | 地址是否为本机已有 IP；端口是否被占用 |
| 远程连不上 | 对端「本机」开关是否打开；地址/端口/凭据是否正确；加密隧道是否连通 |

## 安全提示

bridge 使用明文 `ws://` 和 token，token 等价于被控端的完整控制权限。只应在 Tailscale、SSH、WireGuard 等加密链路中使用，不要直接暴露到不可信局域网或公网。优先使用有限时长，用完关闭开关。

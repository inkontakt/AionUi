# Hermes Remote Defaults In A Fork

AionUi already supports remote agents through the OpenClaw Gateway protocol. A fork is useful when you want your own branding, release cadence, or default Hermes connection values without changing upstream.

The Remote Agent form can be prefilled at build time with Vite environment variables:

```bash
VITE_AIONUI_HERMES_GATEWAY_URL=wss://hermes.example.com/gateway
VITE_AIONUI_HERMES_AGENT_NAME=Hermes
VITE_AIONUI_REMOTE_AGENT_AUTH_TYPE=bearer
VITE_AIONUI_REMOTE_AGENT_ALLOW_INSECURE=false
```

Supported names:

- `VITE_AIONUI_HERMES_GATEWAY_URL`, `VITE_AIONUI_REMOTE_AGENT_URL`, `VITE_AIONUI_DEFAULT_REMOTE_AGENT_URL`
- `VITE_AIONUI_HERMES_AGENT_NAME`, `VITE_AIONUI_REMOTE_AGENT_NAME`, `VITE_AIONUI_DEFAULT_REMOTE_AGENT_NAME`
- `VITE_AIONUI_REMOTE_AGENT_AUTH_TYPE`, `VITE_AIONUI_DEFAULT_REMOTE_AGENT_AUTH_TYPE` (`none` or `bearer`)
- `VITE_AIONUI_REMOTE_AGENT_ALLOW_INSECURE`, `VITE_AIONUI_DEFAULT_REMOTE_AGENT_ALLOW_INSECURE`
- `VITE_AIONUI_REMOTE_AGENT_AVATAR`, `VITE_AIONUI_DEFAULT_REMOTE_AGENT_AVATAR`

Do not put bearer tokens in build-time variables. Renderer build variables are bundled into the app and are inspectable by users. Keep the token entry manual unless you also move secret handling to a trusted backend.

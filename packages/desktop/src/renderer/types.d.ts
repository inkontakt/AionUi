declare module '*.svg' {
  const content: string;
  export default content;
}

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*?raw' {
  const content: string;
  export default content;
}

declare module 'unocss';

interface ImportMetaEnv {
  readonly VITE_AIONUI_DEFAULT_REMOTE_AGENT_ALLOW_INSECURE?: string;
  readonly VITE_AIONUI_DEFAULT_REMOTE_AGENT_AUTH_TYPE?: string;
  readonly VITE_AIONUI_DEFAULT_REMOTE_AGENT_AVATAR?: string;
  readonly VITE_AIONUI_DEFAULT_REMOTE_AGENT_NAME?: string;
  readonly VITE_AIONUI_DEFAULT_REMOTE_AGENT_URL?: string;
  readonly VITE_AIONUI_HERMES_AGENT_NAME?: string;
  readonly VITE_AIONUI_HERMES_GATEWAY_URL?: string;
  readonly VITE_AIONUI_REMOTE_AGENT_ALLOW_INSECURE?: string;
  readonly VITE_AIONUI_REMOTE_AGENT_AUTH_TYPE?: string;
  readonly VITE_AIONUI_REMOTE_AGENT_AVATAR?: string;
  readonly VITE_AIONUI_REMOTE_AGENT_NAME?: string;
  readonly VITE_AIONUI_REMOTE_AGENT_URL?: string;
}

interface ImportMeta {
  readonly env?: ImportMetaEnv;
}

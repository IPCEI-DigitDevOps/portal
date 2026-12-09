/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_BASE_URL?: string;
  readonly VITE_APP_SOCKET_URL?: string;
  readonly VITE_APP_HCAPTCHA_SITEKEY?: string;
  /** Brand selected at build time (`--agent=<brand>`). */
  readonly VITE_BRAND?: string;
}

// Federated micro-frontends loaded at runtime (see `vite.config.mts`).
declare module 'digitalTwinApp/DigitalTwinApp';
declare module 'digitalTwinBuilderApp/DigitalTwinBuilderApp';
declare module 'fragmentRegistryApp/FragmentApp';
declare module 'widgetRegistryApp/WidgetApp';
declare module 'simulationModelRegistryApp/SimulationModelRegistryApp';
declare module 'simulationApp/SimulationApp';
declare module 'dataSourceCatalogApp/DataSourceCatalogApp';
declare module 'machineLearningModelApp/MachineLearningModelApp';

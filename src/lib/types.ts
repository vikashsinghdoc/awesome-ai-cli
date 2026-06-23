export type ResourceType = 'skill' | 'agent' | 'instruction' | 'prompt' | 'tool';
export type AssistantTarget = 'copilot' | 'claude' | 'amp';

export interface CatalogEntry {
  name: string;
  type: ResourceType;
  version: string;
  description: string;
  tags: string[];
  targets?: AssistantTarget[];
  license: string;
  path: string;
}

export interface InstalledResource {
  name: string;
  type: ResourceType;
  version: string;
  target: AssistantTarget;
  installedPath: string;
  installedAt: string;
  pinned?: boolean;
}

export interface InstalledRecord {
  resources: InstalledResource[];
}

export interface CatalogConfig {
  catalogRepo: string;
  defaultTarget?: AssistantTarget;
}

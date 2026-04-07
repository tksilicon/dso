declare global {
  interface Reflect {
    defineMetadata?: (
      metadataKey: unknown,
      metadataValue: unknown,
      target: object,
      propertyKey?: string | symbol,
    ) => void;
    getMetadata?: (
      metadataKey: unknown,
      target: object,
      propertyKey?: string | symbol,
    ) => unknown;
  }

  interface ReflectConstructor {
    defineMetadata?: (
      metadataKey: unknown,
      metadataValue: unknown,
      target: object,
      propertyKey?: string | symbol,
    ) => void;
    getMetadata?: (
      metadataKey: unknown,
      target: object,
      propertyKey?: string | symbol,
    ) => unknown;
  }
}

export {};

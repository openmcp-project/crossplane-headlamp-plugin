import { KubeObject } from '@kinvolk/headlamp-plugin/lib/k8s/cluster';

// ProviderRevision – pkg.crossplane.io/v1
export class ProviderRevision extends KubeObject {
  static apiVersion = 'pkg.crossplane.io/v1';
  static kind = 'ProviderRevision';
  static apiName = 'providerrevisions';
  static isNamespaced = false;

  get spec(): any {
    return this.jsonData.spec;
  }
  get status(): any {
    return this.jsonData.status;
  }

  get conditions(): any[] {
    return this.status?.conditions ?? [];
  }
}

// CompositeResourceDefinition – apiextensions.crossplane.io/v1
export class CompositeResourceDefinition extends KubeObject {
  static apiVersion = 'apiextensions.crossplane.io/v1';
  static kind = 'CompositeResourceDefinition';
  static apiName = 'compositeresourcedefinitions';
  static isNamespaced = false;

  get spec(): any {
    return this.jsonData.spec;
  }
  get status(): any {
    return this.jsonData.status;
  }

  get conditions(): any[] {
    return this.status?.conditions ?? [];
  }
}

// Composition – apiextensions.crossplane.io/v1
export class Composition extends KubeObject {
  static apiVersion = 'apiextensions.crossplane.io/v1';
  static kind = 'Composition';
  static apiName = 'compositions';
  static isNamespaced = false;

  get spec(): any {
    return this.jsonData.spec;
  }
  get status(): any {
    return this.jsonData.status;
  }

  get compositeTypeRef(): { apiVersion: string; kind: string } {
    return this.spec?.compositeTypeRef ?? { apiVersion: '', kind: '' };
  }
}

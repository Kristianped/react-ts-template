export {};

declare global {
  // oxlint-disable-next-line typescript/consistent-type-definitions
  interface ArrayConstructor {
    // oxlint-disable-next-line typescript/no-redundant-type-constituents
    isArray(arg: ReadonlyArray<any> | any): arg is ReadonlyArray<any>;
  }
}

import { isNonBlankString, isFalsy, isString, isArray, isObject } from './is';

type Value = string | boolean | undefined | null;
type Mapping = Record<PropertyKey, unknown>;
type ArgumentArray = {} & Array<Argument>;
type ReadonlyArgumentArray = {} & ReadonlyArray<Argument>;
type Argument = Value | Mapping | ArgumentArray | ReadonlyArgumentArray;

export const classNames = (...args: ArgumentArray): string => {
  const stringMap = new Set<string>();
  const uniqueClassNames: string[] = [];

  const appendClass = (newClass: string | null) => {
    if (!isNonBlankString(newClass)) return;

    const normalized = newClass.trim();
    if (!stringMap.has(normalized)) {
      uniqueClassNames.push(normalized);
      stringMap.add(normalized);
    }
  };

  const parseValue = (arg: Argument) => {
    if (isFalsy(arg)) return;

    if (isString(arg)) {
      appendClass(arg);
      return;
    }

    if (isObject(arg)) {
      if (isArray(arg)) {
        appendClasses(...arg);
        return;
      }

      if (
        arg.toString !== Object.prototype.toString &&
        !arg.toString.toString().includes('[native code]')
      ) {
        // oxlint-disable-next-line typescript/no-base-to-string
        appendClass(arg.toString());
        return;
      }

      for (const key in arg) {
        if (Object.hasOwn(arg, key) && !isFalsy(arg[key])) {
          appendClass(key);
        }
      }
    }
  };

  const appendClasses = (...classes: ArgumentArray) => {
    for (let i = 0; i < classes.length; i++) {
      const arg = classes[i];
      parseValue(arg);
    }
  };

  appendClasses(...args);
  return uniqueClassNames.join(' ');
};

import { DataType } from 'itsamatch';

export type Impl<T> = Record<string, unknown> & T;

export type Eq<T> = { eq: (a: T, b: T) => boolean };

export type Show<T> = { show: (self: T) => string };

export type From<Source, Target> = { from: (self: Source) => Target };

export type Rewrite<T, Into = T> = {
  rewrite: (self: T, f: (value: T) => Into) => Into;
};

export type Constructors<DT extends DataType<Record<string, { variant: string }>>> = {
  [K in DT['variant']]: ((...args: never[]) => DT) | DT;
};

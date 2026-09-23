const fs = require('fs');
let code = fs.readFileSync('C:\\Users\\Lisha G L\\components_raw.js', 'utf8');

// In components_raw.js:
// `x` is jsx runtime: (0, x.jsx), (0, x.jsxs), x.Fragment
// `b` is React: (0, b.useState), (0, b.useEffect), etc.
// `S` is the dictionary of translations

// Let's create an ES module wrapper:
const esmHeader = `// @ts-nocheck
import React, { useState, useEffect, useMemo, useRef } from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import { translations as S } from './translations';

const x = jsxRuntime;
const b = React;
`;

// Let's clean up any leading comma or semicolon in code:
code = code.trim().replace(/^[,;]+/, '');

// The last component in code is `function N() { ... }` which renders the app.
// Let's rename or export N as default
code = code.replace(/function N\(\)\s*\{/, 'export default function App() {\n');

const fullComponentCode = esmHeader + '\n' + code;

fs.writeFileSync('D:\\Banking app\\src\\SaralBankApp.tsx', fullComponentCode);
console.log('Saved SaralBankApp.tsx of length:', fullComponentCode.length);

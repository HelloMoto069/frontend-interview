import { hr } from './hr.js';
import { javascript } from './javascript.js';
import { typescript } from './typescript.js';
import { html } from './html.js';
import { css } from './css.js';
import { reactQA } from './react.js';
import { reactNative } from './reactNative.js';
import { reduxQA } from './redux.js';
import { zustand } from './zustand.js';
import { node } from './node.js';
import { express } from './express.js';
import { practical } from './practical.js';
import { projects } from './projects.js';
import { systemDesign } from './systemDesign.js';
import { lld } from './lld.js';
import { nextjs } from './nextjs.js';
import { mern } from './mern.js';

export const SECTIONS = [
  { key: 'HR',           label: 'HR Round',       icon: '🧑‍💼', sub: 'Intro, strengths, projects, culture' },
  { key: 'Projects',     label: 'Projects',       icon: '📁',  sub: 'Resume-based project questions' },
  { key: 'JavaScript',   label: 'JavaScript',     icon: 'JS',  sub: 'Core JS, async, patterns' },
  { key: 'TypeScript',   label: 'TypeScript',     icon: 'TS',  sub: 'Types, generics, utility types' },
  { key: 'HTML',         label: 'HTML',           icon: '🏷️',  sub: 'Semantics, forms, accessibility' },
  { key: 'CSS',          label: 'CSS',            icon: '🎨', sub: 'Box model, Flexbox, Grid, responsive' },
  { key: 'React',        label: 'React',          icon: '⚛️',  sub: 'Hooks, components, performance' },
  { key: 'Next.js',      label: 'Next.js',        icon: '▲',  sub: 'App Router, SSR/SSG/ISR, Server Components' },
  { key: 'React Native', label: 'React Native',   icon: '📱', sub: 'Core components, lists, perf' },
  { key: 'Redux',        label: 'Redux + Thunk',  icon: '🧰', sub: 'Store, actions, reducers, async' },
  { key: 'Zustand',      label: 'Zustand',        icon: '🐻', sub: 'Lightweight global state' },
  { key: 'Node',         label: 'Node.js',        icon: '🟢', sub: 'Event loop, modules, streams' },
  { key: 'Express',      label: 'Express.js',     icon: '🚂', sub: 'Routing, middleware, APIs' },
  { key: 'Practical',    label: 'Practical Coding', icon: '🧪', sub: 'To-Do, Weather, Date/Time apps' },
  { key: 'System Design', label: 'System Design',  icon: '🏗️', sub: 'HLD: scaling, caching, queues, design problems' },
  { key: 'LLD / OOP',    label: 'LLD / OOP',      icon: '🧩', sub: 'SOLID, design patterns, UML, concurrency' },
  { key: 'MERN',         label: 'MERN Stack',     icon: '🥞', sub: 'Mongo, Express, React, Node FAQ' },
];

export const DATA = {
  HR: hr,
  Projects: projects,
  JavaScript: javascript,
  TypeScript: typescript,
  HTML: html,
  CSS: css,
  React: reactQA,
  'Next.js': nextjs,
  'React Native': reactNative,
  Redux: reduxQA,
  Zustand: zustand,
  Node: node,
  Express: express,
  Practical: practical,
  'System Design': systemDesign,
  'LLD / OOP': lld,
  MERN: mern,
};

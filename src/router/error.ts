import type { RouteRecordRaw } from 'vue-router'
import { errorCodes, errorMeta, normalizeErrorCode } from '@/data/errors'
import ErrorView from '../views/ErrorView.vue'

// Halaman error statis: tiap kode punya URL sendiri (/403, /404, /500, ...),
// ditambah route generik /error/:code, dan catch-all untuk URL tak dikenal.
const codeRoutes: RouteRecordRaw[] = errorCodes.map((code) => ({
  path: `/${code}`,
  name: `error-${code}`,
  component: ErrorView,
  meta: { title: errorMeta[code].title, code },
}))

const genericErrorRoute: RouteRecordRaw = {
  path: '/error/:code',
  name: 'error-code',
  component: ErrorView,
  meta: {
    title: (to: { params: Record<string, unknown> }) =>
      errorMeta[normalizeErrorCode(to.params.code)].title,
    code: (to: { params: Record<string, unknown> }) => normalizeErrorCode(to.params.code),
  },
}

// Catch-all: URL apa pun yang tidak cocok dengan route lain -> 404.
const notFoundRoute: RouteRecordRaw = {
  path: '/:pathMatch(.*)*',
  name: 'not-found',
  component: ErrorView,
  meta: { title: errorMeta[404].title, code: 404 },
}

export const errorRoutes: RouteRecordRaw[] = [...codeRoutes, genericErrorRoute, notFoundRoute]

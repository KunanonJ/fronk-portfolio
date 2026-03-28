import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'

/** @type {import('eslint').Linter.Config[]} */
const eslintConfig = [{ ignores: ['src/payload-types.ts'] }, ...nextCoreWebVitals]

export default eslintConfig

# My Lib Template

[![CI](https://github.com/your-username/my-lib-template/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/my-lib-template/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/my-lib-template.svg)](https://www.npmjs.com/package/my-lib-template)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

一个现代化的 TypeScript 工具库模板，提供完善的开发体验、构建流程和发布机制。

## ✨ 特性

- 🚀 **TypeScript** - 完整的类型支持，提供更好的开发体验
- 📦 **多格式输出** - 同时支持 ESM 和 CommonJS
- ⚡ **tsup** - 基于 esbuild，极速构建
- 🧪 **Vitest** - 快速的单元测试框架
- 📝 **ESLint + Prettier** - 统一的代码风格
- 🔄 **Changesets** - 自动化版本管理和 CHANGELOG 生成
- 🤖 **GitHub Actions** - CI/CD 自动化流程
- 🪝 **Husky** - Git 钩子，提交前自动检查

## 📦 安装

```bash
# npm
npm install my-lib-template

# yarn
yarn add my-lib-template

# pnpm
pnpm add my-lib-template
```

## 🔨 使用

### 类型判断工具

```typescript
import { isString, isNumber, isBoolean, isArray, isObject, isFunction } from 'my-lib-template'

isString('hello')     // true
isNumber(123)         // true
isBoolean(true)       // true
isArray([1, 2, 3])    // true
isObject({ a: 1 })    // true
isFunction(() => {})  // true
```

### 深拷贝

```typescript
import { deepClone } from 'my-lib-template'

const original = {
  name: 'test',
  nested: {
    arr: [1, 2, 3]
  }
}

const cloned = deepClone(original)
console.log(cloned.nested.arr) // [1, 2, 3]
console.log(cloned.nested === original.nested) // false
```

### 防抖与节流

```typescript
import { debounce, throttle } from 'my-lib-template'

// 防抖：在最后一次调用后 300ms 执行
const debouncedFn = debounce(() => {
  console.log('debounced!')
}, 300)

// 节流：每 300ms 最多执行一次
const throttledFn = throttle(() => {
  console.log('throttled!')
}, 300)

// 带选项的防抖
const debouncedWithOptions = debounce(fn, 300, {
  leading: true,   // 首次立即执行
  trailing: true   // 最后一次也执行
})

// 带选项的节流
const throttledWithOptions = throttle(fn, 300, {
  leading: true,   // 首次立即执行
  trailing: true   // 最后一次也执行
})
```

## 🛠️ 开发

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 可用命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 开发模式，监听文件变化自动重新构建 |
| `pnpm build` | 构建生产版本 |
| `pnpm test` | 运行测试（watch 模式） |
| `pnpm test:run` | 运行测试（单次） |
| `pnpm test:coverage` | 运行测试并生成覆盖率报告 |
| `pnpm lint` | 运行 ESLint 检查 |
| `pnpm lint:fix` | 运行 ESLint 并自动修复 |
| `pnpm format` | 使用 Prettier 格式化代码 |
| `pnpm typecheck` | 运行 TypeScript 类型检查 |

### 项目结构

```
my-lib-template/
├── .changeset/          # changesets 配置
├── .github/workflows/   # GitHub Actions 工作流
├── .husky/              # Git 钩子
├── dist/                # 构建输出目录
├── src/                 # 源代码
│   ├── index.ts         # 主入口
│   └── utils/           # 工具函数
├── tests/               # 测试文件
├── .eslintrc.cjs        # ESLint 配置
├── .prettierrc          # Prettier 配置
├── package.json
├── tsconfig.json        # TypeScript 配置
├── tsup.config.ts       # tsup 构建配置
└── vitest.config.ts     # Vitest 测试配置
```

## 📤 发布

本项目使用 [Changesets](https://github.com/changesets/changesets) 进行版本管理。

### 1. 创建变更记录

```bash
pnpm changeset
```

按照提示选择变更类型：
- `patch` - Bug 修复，向后兼容
- `minor` - 新功能，向后兼容
- `major` - 破坏性变更

### 2. 更新版本

```bash
pnpm changeset version
```

这将自动更新 `package.json` 中的版本号并生成 `CHANGELOG.md`。

### 3. 发布到 npm

```bash
pnpm release
```

### 自动发布（推荐）

当代码合并到 `main` 分支时，GitHub Actions 会自动：
1. 检测是否有 changeset 文件
2. 创建 Release PR（包含版本更新和 CHANGELOG）
3. 合并 Release PR 后自动发布到 npm

需要在 GitHub 仓库中配置以下 Secrets：
- `NPM_TOKEN` - npm 发布令牌

## 🔧 自定义配置

### 修改包名

1. 修改 `package.json` 中的 `name` 字段
2. 更新 README 中的相关引用

### 添加新的入口点

编辑 `tsup.config.ts`：

```typescript
export default defineConfig({
  entry: [
    'src/index.ts',
    'src/utils/index.ts'  // 新入口
  ],
  // ...
})
```

然后在 `package.json` 中添加 exports：

```json
{
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.cjs"
    },
    "./utils": {
      "import": "./dist/utils/index.js",
      "require": "./dist/utils/index.cjs"
    }
  }
}
```

### 添加浏览器支持

编辑 `tsup.config.ts` 添加 IIFE 格式：

```typescript
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm', 'iife'],
  globalName: 'MyLib',
  // ...
})
```

## 📄 API 文档

### 类型判断

| 函数 | 说明 | 返回类型 |
|------|------|----------|
| `isString(value)` | 判断是否为字符串 | `value is string` |
| `isNumber(value)` | 判断是否为数字（排除 NaN） | `value is number` |
| `isBoolean(value)` | 判断是否为布尔值 | `value is boolean` |
| `isArray(value)` | 判断是否为数组 | `value is T[]` |
| `isObject(value)` | 判断是否为纯对象 | `value is Record<string, unknown>` |
| `isFunction(value)` | 判断是否为函数 | `value is Function` |

### 工具函数

| 函数 | 说明 |
|------|------|
| `deepClone<T>(source: T): T` | 深拷贝对象或数组 |
| `debounce(fn, wait, options?)` | 创建防抖函数 |
| `throttle(fn, wait, options?)` | 创建节流函数 |

### 类型定义

```typescript
interface DebounceOptions {
  leading?: boolean   // 是否在延迟开始前调用，默认 false
  trailing?: boolean  // 是否在延迟结束后调用，默认 true
}

interface ThrottleOptions {
  leading?: boolean   // 是否在节流开始前调用，默认 true
  trailing?: boolean  // 是否在节流结束后调用，默认 true
}
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'feat: add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

### 提交规范

本项目遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新功能
- `fix:` Bug 修复
- `docs:` 文档更新
- `style:` 代码格式（不影响代码运行）
- `refactor:` 重构
- `test:` 测试相关
- `chore:` 构建/工具相关

## 📜 License

[MIT](LICENSE) © Your Name

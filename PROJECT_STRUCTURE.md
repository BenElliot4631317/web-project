# 高校实习信息管理平台 · 项目结构文档

> 生成日期：2026-11-04
> 项目性质：本科毕业论文配套的全栈原型工程
> 运行模式：Next.js App Router 一体化全栈（前端 + Route Handler 后端）

---

## 一、项目总览

本项目是一个面向高校学生、企业招聘方、系统管理员三类角色的**实习信息管理平台**。核心能力包括：账号体系（注册/登录/JWT 会话）、个人中心（档案维护）、实习岗位发布与浏览、投递申请流程。技术选型上采用 Next.js 16 + React 19 提供一体化全栈体验，Prisma 7 驱动 PostgreSQL，Tailwind CSS v4 完成样式系统。

### 三种角色

| 角色 | 枚举值 | 典型能力 |
|---|---|---|
| 学生 | `STUDENT` | 浏览岗位、投递简历、维护个人档案 |
| 企业 | `ENTERPRISE` | 发布实习岗位、管理投递申请、维护企业档案 |
| 管理员 | `ADMIN` | 用户管理、岗位审核、全局数据治理 |

当前代码中**三种角色已在数据层和 UI 层预留，但权限校验（哪些角色能访问哪些路由）尚未在中间层完整落地**——`proxy.ts` 仅区分登录/未登录，不检查角色。

### 当前开发阶段

基础账号体系（注册、登录、登出、会话维持）已完成；Profile 个人中心 UI 框架已搭建（含侧边栏导航）；用户信息展示页已打通 ContentOutline/ContentRow 组件组合；实习岗位、投递申请的**数据模型已设计完成，但对应的前端页面和 API 尚未实现**，属于"后端先行"状态。

---

## 二、技术栈

| 分类 | 依赖 | 版本 | 作用 |
|---|---|---|---|
| 前端框架 | Next.js | 16.2.6 | App Router + Server Components + 内置 Route Handler 后端 + `proxy.ts` 路由守卫 |
| UI 框架 | React | 19.2.4 | 19 版引入的 Server Component 范式 |
| 语言 | TypeScript | 5.x | `strict: true`，路径别名 `@/*` |
| 样式 | Tailwind CSS | v4 | 通过 `@tailwindcss/postcss` 接入，CSS-in-JS 方式，`@theme inline` 配置主题 |
| ORM | Prisma | 7.8.0 | Driver Adapter 模式，客户端生成到 `app/generated/prisma` |
| 数据库驱动 | pg | 8.22.0 | 与 `@prisma/adapter-pg` 配合 |
| 认证 | jose | 6.2.12 | JWT 签发/校验（HS256） |
| 密码哈希 | bcrypt | 6.0.0 | rounds=12 |
| 图标 | lucide-react | 1.23.0 | 仅客户端组件使用 |
| Lint | ESLint 9 | flat config | `eslint-config-next` |

### 运行时环境变量

```
JWT_SECRET       # 启动时必须存在，否则 auth.ts 抛错
DATABASE_URL     # 由 PrismaPg adapter 消费，必须为 postgresql://... 连接串
NODE_ENV         # production 下 cookie secure 生效
```

---

## 三、目录结构

```
web-project/
│
├── app/                              Next.js App Router（路由 = 文件夹）
│   ├── layout.tsx                    根布局：字体、html/body 外壳、全局 metadata
│   ├── globals.css                   Tailwind v4 入口 + CSS 变量主题 + 字体回退
│   ├── page.tsx                      首页 "/"（当前为空壳）
│   │
│   ├── login/
│   │   └── page.tsx                  登录页（Client Component）
│   ├── register/
│   │   └── page.tsx                  注册页（Client Component）
│   ├── reset-password/
│   │   └── page.tsx                  重置密码（占位页，无后端）
│   ├── browse/
│   │   └── page.tsx                  岗位浏览（占位页，彩色彩色方块+grid）
│   ├── firstpage/
│   │   └── page.tsx                  引导页（占位页，三列卡片）
│   ├── typography/
│   │   └── page.tsx                  字体演示（脚手架残留）
│   │
│   ├── profile/                      个人中心（受保护，proxy 拦截）
│   │   ├── layout.tsx                Profile 专属布局：Navbar + ProfileSidebar + 内容区
│   │   ├── page.tsx                  入口 redirect → /profile/userinfo
│   │   ├── userinfo/page.tsx         ✅ 我的信息（ContentOutline 风格卡片）
│   │   ├── studentresume/page.tsx    简历（占位）
│   │   ├── internapply/page.tsx      我的投递（占位）
│   │   └── logout/page.tsx           登出确认（Client Component）
│   │
│   ├── admin/                        管理后台（受保护，proxy 拦截）
│   │   ├── layout.tsx                占位 layout，无实际内容
│   │   ├── page.tsx                  占位
│   │   └── user/page.tsx             占位（用户管理）
│   │
│   ├── api/auth/                     Route Handler（后端 API）
│   │   ├── register/route.ts         POST 用户注册
│   │   ├── login/route.ts            POST 用户登录
│   │   ├── logout/route.ts           POST 用户登出（删 Cookie）
│   │   └── me/route.ts               GET 当前登录态
│   │
│   └── generated/prisma/             Prisma 自动生成的 Client（gitignore，勿手动编辑）
│
├── components/                       复用 UI 组件（全部为 Client Component）
│   ├── Navbar.tsx                    顶栏：Logo / 搜索框 / 登录态 / 用户下拉菜单
│   ├── ProfileSidebar.tsx            个人中心侧边栏：usePathname 高亮当前路由
│   ├── MenuItem.tsx                  菜单项：href→Link 分支，否则→button 分支
│   ├── DropdownMenuItem.tsx          下拉菜单项：Link 封装 + 圆角胶囊样式
│   ├── UserDropdown.tsx              用户下拉容器：absolute 定位 + shadow + children slot
│   ├── Notification.tsx              通知：入场/出场动画 + 自动卸载 + success/error 两色
│   ├── Button.tsx                    按钮：primary/secondary/danger 三种变体
│   ├── Input.tsx                     输入框：左图标 + 错误提示 + 可配置边框/底色
│   ├── Link.tsx                      Link 封装：hover:underline underline-offset-3
│   ├── ContentRow.tsx                表单行：label + children + 修改按钮 + 可选分割线
│   ├── ContentOutline.tsx            表单容器卡片：克隆子 ContentRow 自动控制最后一行无分割线
│   └── ContentRowTitle.tsx           分组标题：<h3> font-light
│
├── lib/                              框架无关的领域工具（可 Server/Client 混用，注意不能用 Node API 于 Client）
│   ├── auth.ts                       JWT 签发(createToken)/验证(verifyToken)/会话(getSession)
│   └── prisma.ts                     PrismaClient 单例（globalThis 缓存 + PrismaPg adapter）
│
├── prisma/
│   ├── schema.prisma                 完整数据模型：7 张表 + 5 个枚举
│   └── migrations/                   6 次迁移，详见"数据库演进史"
│
├── proxy.ts                          Next.js 16 路由守卫（替代旧 middleware）
├── next.config.ts                    空配置
├── tsconfig.json                     strict + bundler resolution + @/* 别名
├── package.json                      依赖声明
├── postcss.config.mjs                Tailwind v4 + autoprefixer
├── eslint.config.mjs                 Next.js 16 ESLint 9 flat config
└── prisma.config.ts                  Prisma 额外配置
```

---

## 四、数据模型

完整定义见 [prisma/schema.prisma](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/prisma/schema.prisma)。

### 关系图

```
        ┌──────────┐ 1          1 ┌────────────────┐
        │  School   │──────────────│    Major        │  (同校同名唯一约束)
        └────┬─────┘ 1      *     └────────┬───────┘
             │ 1                            │ *
   ┌─────────┴──────────┐                  │
   │                    │                  │ *
   │ *                  │ *               │
┌──┴──────────┐  ┌──────┴─────────┐      │
│StudentProfile│  │ CompanyProfile │      │
└──────┬──────┘  └────────┬───────┘      │
       │ 1                │ 1             │
   ┌───┴────┐        ┌────┴──────────┐    │
   │  User   │  * ───│   Internship   │────┘  (可限定 school / major / grade 范围)
   └───┬────┘  *     └────┬──────────┘
       │ 1                 │ 1
       │ *            ┌────┴──────────┐
       └─────────────│  Application   │  (用户-岗位 多对多，联合唯一约束)
                     └───────────────┘
```

### 七张业务表

| 模型 | 核心字段 | 关系 |
|---|---|---|
| **User** | id, username(unique), email(unique), password(bcrypt), role(枚举), phone(unique), avatar, bio, isActive, lastLoginAt, realName, createdAt, updatedAt | 1→1 StudentProfile / CompanyProfile；1→N Application |
| **School** | id, name(unique), type, createdAt | 1→N Major；1→N Internship；1→N StudentProfile |
| **Major** | id, name, schoolId(外键), createdAt | 同校同名 `@@unique`；N→1 School(Cascade)；1→N Internship/StudentProfile |
| **StudentProfile** | id, userId(unique), studentId, resumeUrl, majorId, schoolId, grade(枚举), createdAt, updatedAt | 1→1 User(Cascade)；可选关联 Major/School(SET NULL) |
| **CompanyProfile** | id, userId(unique), companyName, industry, address, website, description, verified, companySize(枚举), createdAt, updatedAt | 1→1 User(Cascade)；1→N Internship(Cascade) |
| **Internship** | id, companyId(外键), title, schoolId, majorId, minGrade, maxGrade, salaryMin, salaryMax, location, address, description, requirements, startDate, endDate, positions, status(枚举), createdAt, updatedAt | N→1 Company(Cascade)；可选关联 School/Major；1→N Application(Cascade) |
| **Application** | id, internshipId(外键), userId(外键), resumeUrl, coverLetter, status(枚举), appliedAt, updatedAt | `@@unique([internshipId, userId])` 防重复投递；两边 Cascade |

### 五个枚举

| 枚举 | 值域 | 用途 |
|---|---|---|
| **Role** | STUDENT / ENTERPRISE / ADMIN | User.role，默认 STUDENT |
| **Grade** | FRESHMAN / SOPHOMORE / JUNIOR / SENIOR / GRADUATE | StudentProfile.grade + Internship.minGrade/maxGrade（岗位年级门槛） |
| **CompanySize** | STARTUP / SMALL / MEDIUM / LARGE / ENTERPRISE | CompanyProfile.companySize |
| **InternshipStatus** | DRAFT / PUBLISHED / CLOSED / REJECTED | 岗位发布状态，默认 DRAFT |
| **ApplicationStatus** | PENDING / APPROVED / REJECTED / INTERVIEWED / OFFERED / ACCEPTED | 投递生命周期，默认 PENDING |

### 级联策略说明

| 操作 | 关联 | 策略 | 理由 |
|---|---|---|---|
| 删除 User | StudentProfile / CompanyProfile / Application | **Cascade** | 账号消失 = 所有关联数据一并清理 |
| 删除 CompanyProfile | Internship | **Cascade** | 企业注销 → 岗位一并下线 |
| 删除 Internship | Application | **Cascade** | 岗位关闭 → 投递记录消失 |
| 删除 School | Major | **Cascade** | 学校消失 → 专业消失 |
| 删除 School/Major | StudentProfile / Internship | **SET NULL** | 学校消失不应抹掉学生档案或岗位记录，只断开关联 |

---

## 五、数据库演进史

6 次完整迁移，可用于论文展示迭代过程：

| 版本标签 | 迁移说明 |
|---|---|
| `20260711084408_init` | 初始建表：User + Role 枚举 |
| `20260721072754_add_default_role` | User.role 改为默认值 `STUDENT` |
| `20260721101746_add_user_fields` | 增加 phone、avatar、bio、isActive 等扩展字段 |
| `20260820155855_add_username_uique` | username 加唯一约束 |
| `20260915132657_add_user_profiles` | 引入 StudentProfile / CompanyProfile 两张 1:1 档案表 |
| `20260923210000_add_internship_system` | 完整实习系统：School / Major / Internship / Application + 全部枚举 + 外键 + 联合唯一约束 |

---

## 六、认证体系

### 架构

```
注册  ──► bcrypt.hash(pw, 12) ──► 写库（默认 STUDENT）
登录  ──► bcrypt.compare ──► SignJWT(HS256, 7d) ──► httpOnly Cookie
鉴权  ──► cookies().get("token") ──► jwtVerify ──► TokenPayload
登出  ──► cookieStore.delete("token")
```

核心模块：[lib/auth.ts](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/lib/auth.ts)

| 导出 | 类型 | 说明 |
|---|---|---|
| `TOKEN_COOKIE` | `"token"` | Cookie 名称常量，auth.ts / login route / logout route / proxy 统一引用 |
| `TokenPayload` | `{id, username, role}` | JWT 载荷接口 |
| `createToken(payload)` | async | `SignJWT({...payload}).setProtectedHeader({alg: "HS256"}).setIssuedAt().setExpirationTime("7d")` |
| `verifyToken(token)` | async→TokenPayload? | `jwtVerify` 校验签名 + 过期，返回 null 表示无效 |
| `getSession()` | async→TokenPayload? | 从 `cookies()` 读取 token 后调用 verifyToken |

### 安全设计

- **httpOnly** Cookie：客户端 JS 读不到，防 XSS 偷 token
- **sameSite=lax**：防 CSRF
- **secure=true（生产环境）**：仅 HTTPS 传输
- **不查库的乐观校验**：verifyToken 只验签名/过期，不比对 `lastLoginAt` 或 `isActive`，性能好但代价是封禁实时性不足

### Route Handler 登录态写入

[app/api/auth/login/route.ts](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/api/auth/login/route.ts#L86-L94) 中的 cookie 设置：

```tsx
cookieStore.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,   // 7 天
    path: "/",
});
```

### 客户端登录态同步

httpOnly Cookie 前端无法直接读取，因此 Navbar 在挂载时 `fetch("/api/auth/me")` 拉用户信息，并用 `loading` 态占位避免按钮闪烁。

---

## 七、路由守卫（proxy.ts）

[proxy.ts](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/proxy.ts) 是 Next.js 16 替代 `middleware.ts` 的新机制，在边缘运行时拦截页面请求。

```
matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
```

| 条件 | 行为 |
|---|---|
| 未登录 + path 以 `/profile` 或 `/admin` 开头 | 302 → `/login` |
| 已登录 + path 是 `/login` 或 `/register` | 302 → `/` |
| 其他 | NextResponse.next() 放行 |

**当前局限**：仅区分"登录/未登录"，不检查角色。如 ENTERPRISE 角色也能进入 `/admin` 路由，需要在中间层补充 `session.role` 校验。

---

## 八、页面路由

### 公开路由

| 路由 | 页面文件 | 状态 | 关键技术点 |
|---|---|---|---|
| `/` | [app/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/page.tsx) | 🟡 空壳 | Server Component，无内容 |
| `/login` | [app/login/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/login/page.tsx) | ✅ 完成 | Client Component，表单受控，Notification，1s 后自动跳转 |
| `/register` | [app/register/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/register/page.tsx) | ✅ 完成 | Client Component，实时 validateField + 提交时整体校验；`role: "user"` 表单字段但**后端未接收**（所有用户默认 STUDENT） |
| `/reset-password` | [app/reset-password/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/reset-password/page.tsx) | 🟡 占位 | 无后端 API，无提交逻辑 |
| `/browse` | [app/browse/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/browse/page.tsx) | 🟡 占位 | 彩色彩色方块 + grid 布局，无数据 |
| `/firstpage` | [app/firstpage/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/firstpage/page.tsx) | 🟡 占位 | 三列卡片，无数据 |
| `/typography` | [app/typography/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/typography/page.tsx) | 🟡 占位 | 脚手架残留，字体演示 |

### 受保护路由（proxy 拦截 → `/login`）

| 路由 | 页面文件 | 状态 | 关键技术点 |
|---|---|---|---|
| `/profile` | → redirect `/profile/userinfo` | ✅ 已配置 | `redirect` 函数 |
| `/profile/userinfo` | [app/profile/userinfo/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/profile/userinfo/page.tsx) | ✅ 完成 | ContentOutline + ContentRow 组合卡片；当前硬编码展示数据，未接 API |
| `/profile/studentresume` | [app/profile/studentresume/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/profile/studentresume/page.tsx) | 🟡 占位 | 空 grid |
| `/profile/internapply` | [app/profile/internapply/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/profile/internapply/page.tsx) | 🟡 占位 | `<h1>我的投递</h1>` |
| `/profile/logout` | [app/profile/logout/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/profile/logout/page.tsx) | 🟡 半成品 | Client Component，导入了 `handleLogout` 但模板中**未绑定按钮** |
| `/admin` | [app/admin/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/admin/page.tsx) | 🟡 占位 | `<div>page</div>` |
| `/admin/user` | [app/admin/user/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/admin/user/page.tsx) | 🟡 占位 | `<div>page</div>` |

### 布局

| 文件 | 作用 |
|---|---|
| [app/layout.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/layout.tsx) | 根布局，注入 Geist 字体变量，设置 `lang="zh-CN"`，title 为"高校实习信息系统" |
| [app/profile/layout.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/profile/layout.tsx) | 个人中心专属布局：Navbar + ProfileSidebar（左侧 200px）+ 右侧内容区 |
| [app/admin/layout.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/admin/layout.tsx) | 占位布局，返回 `<div>layout</div>` |

---

## 九、API 路由

完整定义见 `app/api/auth/*/route.ts`。

### POST /api/auth/register

**请求体**

```json
{
  "username": "zhangsan",
  "email": "zhangsan@example.com",
  "password": "secret123",
  "phone": "13800000000"
}
```

**校验流程**：字段完整 → 类型为 string → 用户名≥3字符 → 密码≥6字符 → 邮箱正则 → 手机号正则 → email/username 不重复 → bcrypt.hash(pw, 12) → `prisma.user.create`

**响应**

| 状态码 | 场景 | message |
|---|---|---|
| 201 | 注册成功 | `"注册成功"` + user 对象（id/email/username/phone） |
| 400 | 缺字段 / 类型错 / 长度不够 / 格式错 | 对应中文提示 |
| 409 | email 已注册 / username 已存在 | `"邮箱已经注册"` / `"用户名已经存在"` |
| 500 | Prisma 异常 | `"服务器错误"` |

**注意**：注册 API **没有接收也没有写入** `role` 字段，所有用户默认 `STUDENT`。前端表单里有 `role: "user"` 但属于死代码。

### POST /api/auth/login

**请求体**

```json
{ "username": "zhangsan 或 zhangsan@example.com", "password": "secret123" }
```

**校验流程**：`prisma.user.findFirst({OR:[username, email]})` → bcrypt.compare → createToken（HS256, 7d）→ cookieStore.set httpOnly Cookie

**响应**

| 状态码 | 场景 |
|---|---|
| 200 | 登录成功，Set-Cookie: token=... |
| 400 | 缺字段 / 类型错 |
| 404 | 用户不存在 |
| 401 | 密码错误 |
| 500 | 服务器异常 |

### POST /api/auth/logout

删除 `TOKEN_COOKIE`，返回 `{message: "退出成功"}`。

### GET /api/auth/me

`getSession()` 从 Cookie 读 JWT → verifyToken → 返回用户公开信息。未登录返回 401。

```json
{ "user": { "id": 1, "username": "zhangsan", "role": "STUDENT" } }
```

---

## 十、组件库

### UI 基础组件

| 组件 | 文件 | 关键设计 |
|---|---|---|
| **Button** | [Button.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/Button.tsx) | React.ButtonHTMLAttributes 交叉类型 + `variant="primary"\|"secondary"\|"danger"`；primary 是黄色（#F3E37C），secondary 是白底灰边，danger 样式为空壳。基础样式: rounded-[10px] px-[24px] py-[12px] transition font-normal text-[#5A5A5A] text-sm |
| **Input** | [Input.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/Input.tsx) | React.InputHTMLAttributes 交叉类型；支持 `bordered`（默认 true）、`leftIcon`（绝对定位居中 16px）、`error`（上方红字提示）、`bgColor`（内联 style）；focus 态 ring-[#EEA243]（橙色） |
| **Link** | [Link.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/Link.tsx) | Next Link 封装，默认 hover:underline underline-offset-3 text-sm |

### 导航组件

| 组件 | 文件 | 关键设计 |
|---|---|---|
| **Navbar** | [Navbar.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/Navbar.tsx) | Client Component；挂载时 fetch `/api/auth/me`；`loading` 态占位防闪烁；头像点击打开 UserDropdown；click-outside 关闭（useRef + mousedown 监听） |
| **MenuItem** | [MenuItem.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/MenuItem.tsx) | href → `<Link aria-current={isActive}>`，否则 → `<button>`；isActive 时 Link 分支追加 `bg-[#F5F7FA] rounded-[8px]`；图标通过 `icon: Icon`（重命名语法要求） |
| **DropdownMenuItem** | [DropdownMenuItem.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/DropdownMenuItem.tsx) | 简单 Link 封装，胶囊形圆角 + hover 灰底；href 为空时仍会渲染 Link，注意 onClick handler 可能被 Link 行为吞掉 |
| **ProfileSidebar** | [ProfileSidebar.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/ProfileSidebar.tsx) | Client Component；`usePathname()` 读取当前路由；`pathname === item.href` 精确匹配 active（子路由需注意改为 startsWith） |
| **UserDropdown** | [UserDropdown.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/UserDropdown.tsx) | 纯容器：absolute right-0 top-full z-50 shadow-xl；children slot；被 Navbar 条件渲染 |

### 表单卡片体系（三者配合使用）

| 组件 | 文件 | 职责 |
|---|---|---|
| **ContentRowTitle** | [ContentRowTitle.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/ContentRowTitle.tsx) | 分组标题 `<h3>`，font-light mb-[10px] |
| **ContentRow** | [ContentRow.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/ContentRow.tsx) | 单行：label + children + 修改按钮；分割线默认显示，可通过 showDivider 关闭；已 export ContentRowProps 接口供父组件引用 |
| **ContentOutline** | [ContentOutline.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/ContentOutline.tsx) | 容器卡片：白 bg + 边框 + 圆角 + p-[18px] + flex-col gap-[12px] + mb-[10px]；通过 `Children.toArray → isValidElement 过滤 → cloneElement 覆盖 showDivider: index !== lastIndex` 自动让最后一行无分割线 |

### 反馈组件

| 组件 | 文件 | 关键设计 |
|---|---|---|
| **Notification** | [Notification.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/components/Notification.tsx) | Client Component；三段 setTimeout（20ms 入场 / 3020ms 开始出场 / 3320ms 从 DOM 卸载）；`shown` 控制 class 触发 transition，`render` 控制 DOM 卸载；fixed top-5 right-5 z-50；success 绿 bg-green-500，error 红 bg-red-500 |

---

## 十一、领域工具层

### lib/auth.ts

- `process.env.JWT_SECRET` 在模块顶层校验，缺失立即 throw（启动期 fail-fast）
- `TokenPayload` 接口：`{id: number, username: string, role: string}`
- `jose` 库使用 `TextEncoder` 将 secret 转为 `Uint8Array`（Node 原生 API）

### lib/prisma.ts

- `prismaPg` adapter 显式注入 `DATABASE_URL`，比 Prisma 默认行为更可控
- 开发模式下 `globalThis.prisma = prisma` 缓存 client，避免热重载反复创建连接池（Next.js 官方推荐）
- PrismaClient 生成路径：`app/generated/prisma/client`

---

## 十二、样式系统

### globals.css（Tailwind v4 配置）

```css
@import "tailwindcss";

:root { --background: #F5F7FA; --foreground: #171717; }

@theme inline {
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --font-sans: var(--font-geist-sans);
    --font-mono: var(--font-geist-mono);
}

body { font-family: Geist, "Microsoft YaHei", "PingFang SC", Arial, sans-serif; }
```

- **Tailwind v4 新语法**：通过 `@import` 引入，不再需要 `tailwind.config.js`；主题在 `@theme inline` 中内联声明
- **字体**：根布局注入 Geist（Next.js 默认），body 层追加中文字体回退链
- **全局背景**：#F5F7FA（浅灰），与白色卡片形成层次

### 颜色主色

- 主色（按钮 primary）：#F3E37C → hover #F3D34A → active #D8CA75
- 次要按钮：白色 → hover #F2F2F7 → active #E7E9EC
- 边框：#CACACA 或 #D1D1D6
- 文字：#5A5A5A（深灰）/ #171717（黑）
- focus ring：#EEA243（橙色）

---

## 十三、Next.js 16 与旧版本的关键差异

本项目使用 Next.js 16.2.6，相比主流教程中的 Next 14/15 有以下突破：

| 特性 | Next 15 | Next 16 |
|---|---|---|
| 路由守卫 | `middleware.ts` + `export function middleware()` | **`proxy.ts`** + `export async function proxy()` |
| Prisma adapter | 无 | Next 16 推荐通过 `@prisma/adapter-pg` 显式注入连接 |
| 字体 | `next/font` | `next/font/google`（Geist 仍有效，但 `localFont` 方式调整） |
| 配置 | `tailwind.config.js` | Tailwind v4 内联主题 |

**AGENTS.md 特别提醒**：写代码前要先读 `node_modules/next/dist/docs/` 中的相关指南。

---

## 十四、跨层依赖图

```
app/api/auth/*/route.ts  ──►  lib/prisma.ts  ──►  Prisma Client  ──►  PostgreSQL
       │                           │
       ├──►  lib/auth.ts  ──►  jose
       │
       └──►  bcrypt

app/*/page.tsx           ──►  components/*          (纯 UI 组件)
app/profile/layout.tsx   ──►  components/ProfileSidebar + Navbar
components/ContentRow    ◄──  components/ContentOutline  (父子组合)

proxy.ts                 ──►  lib/auth.ts.verifyToken  (边缘运行时，不进 Prisma)

浏览器 ──fetch("POST /api/auth/register")──► Route Handler ──write Cookie
浏览器 ──带 Cookie 请求页面──► proxy.ts 放行/拦截 ──► Server Component 渲染
浏览器 ──fetch("GET /api/auth/me")──► Navbar useEffect ──► 渲染登录态
```

---

## 十五、已识别的问题清单

按影响程度排序，可作为下一阶段开发的 TODO：

### 🔴 需要修复

1. **注册 API 不接收 role**：前端表单有 `role: "user"` 但后端丢弃，所有用户默认 STUDENT。应让后端接收并校验为合法枚举值。
2. **登出页面未绑定 handleLogout**：[logout/page.tsx](file:///d:/Homework/本科时期毕业论文/本科毕业论文/project/web-project/app/profile/logout/page.tsx) 定义了 `handleLogout` 但模板里没有 `<button onClick={handleLogout}>`，两个 loader 图标孤零零转。
3. **DropdownMenuItem 链接行为与 onClick 冲突**：始终渲染 `<Link href={href || ""}>`，当 href 为空时 onClick handler 被 Link 的跳转行为吞掉。应像 MenuItem 一样分支。
4. **proxy.ts 缺少角色级路由守卫**：ENTERPRISE/ADMIN 也能进入所有 `/admin` 页面；需要 Session.role 检查。

### 🟡 建议改进

5. **register/page.tsx 组件命名不规范**：`function page()` + 底部 `export default page`，其他合法但与登录页 `LoginPage` 命名风格不一致。login 曾因 Hook 报错改过名，register 暂未用 Hook 所以 ESLint 没报，但将来加了就会触发。
6. **reset-password/page.tsx / admin 占位页 同理**：组件名都是小写 `page()`。
7. **Navbar 头像和用户信息硬编码**：下拉菜单里的 `Benjamin Elliot` / `zhou4631317@gmail.com` 来自登录态 API，但头像路径也硬编码，应改为从 `/api/auth/me` 扩展返回 avatar 字段。
8. **Navbar 点击外部关闭 ref 作用域**：`menuRef` 声明在组件顶部但在 click-outside effect 里引用，逻辑正确但 `handleClickOutside` 里用的是 `menuRef.current` 而非 `ref.current`——哦不，代码里是对的，见 Navbar.tsx L42。
9. **ProfileSidebar active 精确匹配问题**：`pathname === item.href` 在子路由（如 `/profile/userinfo/...`）下可能不命中，建议改用 `pathname.startsWith(item.href)`。
10. **Input error prop 位置**：error 提示渲染在 input **上方**，通常表单校验错误应在 input 下方；当前 error 存在时 input 边框变红但提示不在同一视觉流。
11. **ContentRow 的 button 未绑定 onAction**：props 定义了 `onAction?: () => void` 但 button 的 `onClick` 为空，点击"修改"没反应。

### 🟢 待开发（论文功能点）

12. **实习岗位模块**：Internship 的增删改查 API + 企业发布岗位 UI + 岗位详情页
13. **投递申请模块**：Application API + 学生投递 UI + 企业审核队列
14. **学校/专业数据初始化**：Migration 只建表，需要种子数据
15. **lastLoginAt 更新**：登录成功后 Prisma update 一行
16. **isActive 账号状态**：封禁校验（当前 proxy 只验 JWT，不查库）
17. **管理员审核流程**：Internship.status / ApplicationStatus 的状态机实现

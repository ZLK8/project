# Football Predictions Automation Platform

自动化足球预测文章生成和发布系统

## 功能特点

- 📊 自动抓取每日比赛数据
- ✍️ AI生成600-800字越南语预测文章
- 📝 自动发布到WordPress
- 📱 自动推送Telegram通知
- 📈 完整的任务历史记录
- 🎯 SEO优化的内容

## 部署指南

### 1. WordPress配置

1. 登录WordPress后台
2. 进入 **用户 → 个人资料**
3. 创建新的**应用密码**
4. 复制生成的密码（格式：xxxx xxxx xxxx xxxx）

确保WordPress REST API已启用（默认启用）：
- 测试地址：`https://your-domain.com/wp-json/wp/v2/posts`

### 2. Telegram Bot配置

1. 找到 [@BotFather](https://t.me/BotFather)
2. 发送 `/newbot` 创建机器人
3. 获取Bot Token
4. 创建频道/群组并添加Bot为管理员
5. 获取Chat ID

**获取Chat ID方法：**
```bash
# 方法1：使用频道用户名
@your_channel_name

# 方法2：使用群组ID
# 先发送消息到群组，然后访问：
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
# 在返回的JSON中找到 chat.id
```

### 3. Supabase配置

数据库已自动配置，包含以下表：
- `matches` - 比赛数据
- `predictions` - 预测数据
- `performance_records` - 历史记录
- `automation_jobs` - 自动化任务

环境变量在 `.env` 文件中已设置。

### 4. 部署到Vercel

#### 方法A：使用Vercel CLI（推荐）

```bash
# 安装Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel

# 生产环境部署
vercel --prod
```

#### 方法B：通过GitHub自动部署

1. 推送代码到GitHub仓库
2. 访问 [vercel.com](https://vercel.com)
3. 点击 "Import Project"
4. 选择你的GitHub仓库
5. Vercel会自动检测Vite配置并部署

### 5. 使用系统

部署完成后：

1. 访问你的网站
2. 点击 "Show Automation Panel"
3. 配置WordPress和Telegram设置：
   - WordPress Site URL: `https://your-wordpress-site.com`
   - Username: 你的WordPress用户名
   - Password: 应用密码
   - Bot Token: Telegram机器人token
   - Chat ID: Telegram频道/群组ID
4. 测试连接
5. 点击 "Run Automation Now" 开始自动化

## 自动化流程

```
获取今日比赛
    ↓
生成预测文章（600-800字）
    ↓
发布到WordPress（自动分类、标签）
    ↓
发送Telegram通知
    ↓
保存任务记录
```

## 定时任务设置

### 方法1：使用Vercel Cron Jobs

在Vercel项目设置中添加Cron Job：

1. 进入项目设置
2. 添加Environment Variables（如果需要）
3. 在vercel.json中配置cron

### 方法2：使用外部Cron服务

使用 cron-job.org 或类似服务定期访问：
```
https://your-site.vercel.app/api/run-automation
```

### 方法3：本地Cron（如果有服务器）

```bash
# 编辑crontab
crontab -e

# 每2小时运行一次
0 */2 * * * curl https://your-site.vercel.app/api/run-automation
```

## WordPress文章格式

生成的文章包含：

1. **📋 Thông tin trận đấu** - 比赛基本信息
2. **📊 Phong độ hai đội** - 两队状态分析
3. **📜 Lịch sử đối đầu** - 历史交锋
4. **🎯 Nhận định chuyên gia** - 专家分析
5. **💡 Kèo đề xuất** - 投注建议
6. **🔮 Dự đoán tỷ số** - 比分预测

## SEO优化

- 自动标题：`Soi kèo [队名] vs [队名] - [赛事]`
- 自动摘要：包含关键信息
- 分类：自动创建赛事分类
- 标签：soi kèo, dự đoán bóng đá, 队名等

## 故障排除

### WordPress连接失败
- 检查REST API是否启用
- 确认应用密码格式正确
- 检查站点URL是否正确（不要带末尾斜杠）

### Telegram发送失败
- 确认Bot Token正确
- 确认Bot是频道/群组管理员
- 检查Chat ID格式（频道用@开头，群组用负数）

### 没有比赛数据
- 检查Supabase数据库中是否有今日比赛
- 手动添加测试数据到 `matches` 表

## 手动添加比赛数据

```sql
INSERT INTO matches (
  home_team,
  away_team,
  competition,
  match_date,
  asian_handicap,
  over_under,
  predicted_score,
  is_featured
) VALUES (
  'Brazil',
  'Argentina',
  'World Cup',
  '2024-01-15 02:00:00+00',
  'Brazil -0.5',
  '2.5',
  '2-1',
  true
);
```

## 技术栈

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **CMS**: WordPress REST API
- **Notifications**: Telegram Bot API
- **Deployment**: Vercel

## 注意事项

⚠️ **重要**：
- 保护好WordPress应用密码和Telegram Bot Token
- 不要将敏感信息提交到Git仓库
- 建议为WordPress API创建专门的用户账户
- 定期检查自动化任务日志

## 支持

如需帮助，请检查：
- WordPress REST API文档
- Telegram Bot API文档
- Supabase文档
- Vercel部署文档

# 部署指南（中文）

## 系统架构说明

这套系统不是部署到WordPress上，而是：

```
React前端应用（Vercel）
    ↓ 通过API调用
WordPress（你的现有网站）
    ↑ 接收文章发布请求
Telegram Bot
    ↑ 接收通知请求
Supabase数据库
    ↑ 存储数据
```

## 完整部署步骤

### 第一步：配置WordPress

1. **启用REST API**（默认已启用）
   - 测试地址：访问 `https://你的网站.com/wp-json/wp/v2/posts`
   - 应该看到JSON数据而不是404错误

2. **创建应用密码**
   ```
   1. 登录WordPress后台
   2. 用户 → 个人资料
   3. 滚动到底部 "应用密码" 部分
   4. 输入名称（如：自动发布机器人）
   5. 点击"添加新应用密码"
   6. 复制生成的密码（格式：abcd efgh ijkl mnop）
   7. 保存这个密码，以后无法再次查看
   ```

3. **安装推荐插件（可选）**
   - Yoast SEO - 更好的SEO支持
   - WP REST API Controller - 更细粒度的API控制

### 第二步：创建Telegram机器人

1. **创建Bot**
   ```
   1. 在Telegram搜索 @BotFather
   2. 发送: /newbot
   3. 输入机器人名称（如：足球预测助手）
   4. 输入用户名（如：football_prediction_bot）
   5. 保存Bot Token（如：123456789:ABCdefGHIjklMNOpqrsTUVwxyz）
   ```

2. **创建频道/群组**
   ```
   1. 创建新的Telegram频道或群组
   2. 将你的Bot添加为管理员
   3. 给它发帖权限
   ```

3. **获取Chat ID**

   **方法1 - 使用频道用户名（最简单）：**
   ```
   @your_channel_name
   ```

   **方法2 - 获取数字ID：**
   ```
   1. 在你的频道/群组发送一条消息
   2. 访问：
      https://api.telegram.org/bot<你的BOT_TOKEN>/getUpdates
   3. 找到 "chat":{"id":-1001234567890}
   4. 复制这个ID（包括负号）
   ```

### 第三步：部署React应用到Vercel

#### 选项A：通过GitHub（推荐新手）

1. **准备代码**
   ```bash
   # 如果还没有Git仓库
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **推送到GitHub**
   ```bash
   # 在GitHub创建新仓库
   # 然后执行：
   git remote add origin https://github.com/你的用户名/仓库名.git
   git branch -M main
   git push -u origin main
   ```

3. **部署到Vercel**
   ```
   1. 访问 vercel.com
   2. 用GitHub账号登录
   3. 点击 "Add New Project"
   4. 选择你的仓库
   5. 点击 "Import"
   6. 保持默认设置
   7. 点击 "Deploy"
   8. 等待部署完成（1-2分钟）
   ```

#### 选项B：使用Vercel CLI（高级用户）

```bash
# 安装Vercel CLI
npm install -g vercel

# 登录Vercel
vercel login

# 部署到预览环境
vercel

# 部署到生产环境
vercel --prod
```

### 第四步：配置和测试系统

1. **访问你的网站**
   ```
   https://你的项目名.vercel.app
   ```

2. **打开自动化面板**
   - 点击页面上的 "Show Automation Panel" 按钮

3. **配置WordPress**
   ```
   Site URL: https://你的wordpress站点.com
   Username: 你的WordPress用户名
   Password: 之前创建的应用密码（xxxx xxxx xxxx xxxx）
   ```

4. **配置Telegram**
   ```
   Bot Token: 123456789:ABCdefGHIjklMNOpqrsTUVwxyz
   Chat ID: @your_channel 或 -1001234567890
   ```

5. **测试连接**
   - 点击 "Test Connection" 按钮
   - 确认两个服务都连接成功

6. **添加测试数据**

   在Supabase数据库中添加测试比赛：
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
     NOW() + INTERVAL '2 hours',
     'Brazil -0.5',
     '2.5',
     '2-1',
     true
   );
   ```

7. **运行自动化**
   - 点击 "Run Automation Now"
   - 查看任务历史
   - 检查WordPress是否有新文章
   - 检查Telegram频道是否收到通知

### 第五步：设置定时任务

#### 方法1：使用Cron-Job.org（最简单）

```
1. 访问 cron-job.org
2. 注册免费账号
3. 创建新的Cron Job
4. URL: https://你的网站.vercel.app
5. 设置时间：每2小时运行一次
6. 0 */2 * * * (Cron表达式)
```

#### 方法2：创建Supabase Edge Function（推荐）

将自动化逻辑部署为Edge Function，然后使用Supabase的Cron功能。

#### 方法3：如果有自己的服务器

```bash
# 编辑crontab
crontab -e

# 添加任务（每2小时运行）
0 */2 * * * curl -X POST https://你的网站.vercel.app/api/automation

# 或者使用Python脚本
0 */2 * * * python3 /path/to/auto_post.py
```

## Python独立脚本版本（可选）

如果你想用纯Python而不是React应用：

```python
# auto_post.py
import requests
from bs4 import BeautifulSoup
from datetime import datetime

# WordPress配置
WP_URL = "https://你的网站.com/wp-json/wp/v2/posts"
WP_USER = "admin"
WP_PASS = "xxxx xxxx xxxx xxxx"

# Telegram配置
TG_TOKEN = "123456789:ABC..."
TG_CHAT = "@your_channel"

def generate_article(match):
    title = f"Soi kèo {match['home']} vs {match['away']}"
    content = f"""
    <h2>📋 Thông tin trận đấu</h2>
    <p>Đội nhà: {match['home']}</p>
    <p>Đội khách: {match['away']}</p>
    ...
    """
    return {"title": title, "content": content}

def publish_to_wordpress(article):
    auth = (WP_USER, WP_PASS)
    data = {
        "title": article["title"],
        "content": article["content"],
        "status": "publish",
        "categories": [1],
        "tags": ["soi kèo", "dự đoán"]
    }
    response = requests.post(WP_URL, json=data, auth=auth)
    return response.json()

def send_telegram(match, url):
    message = f"""
    🔥 Kèo mới: {match['home']} vs {match['away']}
    👉 Xem ngay: {url}
    """
    tg_url = f"https://api.telegram.org/bot{TG_TOKEN}/sendMessage"
    requests.post(tg_url, json={"chat_id": TG_CHAT, "text": message})

# 主流程
if __name__ == "__main__":
    # 1. 获取今日比赛
    matches = get_today_matches()

    # 2. 处理每场比赛
    for match in matches:
        article = generate_article(match)
        result = publish_to_wordpress(article)
        send_telegram(match, result['link'])

    print(f"完成: 处理了 {len(matches)} 场比赛")
```

然后设置cron：
```bash
0 */2 * * * python3 /path/to/auto_post.py
```

## 常见问题

### Q: WordPress返回401错误
A: 检查应用密码是否正确，用户名是否正确

### Q: Telegram发送失败
A:
- 确认Bot是频道管理员
- Chat ID格式正确（频道用@，群组用负数）
- Bot Token没有空格

### Q: 找不到今日比赛
A:
- 检查Supabase数据库中是否有数据
- 确认match_date是今天的日期
- 手动插入测试数据

### Q: 文章发布成功但格式乱了
A:
- WordPress可能过滤了HTML
- 在WordPress设置中允许更多HTML标签
- 或使用Markdown格式

### Q: 如何自动获取比赛数据？
A:
- 使用football-data.org API
- 使用RapidAPI的足球数据API
- 爬取体育网站（注意合法性）

## 成本估算

- **Vercel**: 免费（Hobby计划）
- **Supabase**: 免费（最多500MB数据库）
- **WordPress**: 你现有的主机费用
- **Telegram**: 完全免费
- **域名**: 可选，约$10/年

**总计**: $0-10/年

## 下一步优化

1. 添加更多数据源
2. 使用真实的AI生成更好的内容（OpenAI API）
3. 添加用户认证
4. 创建后台管理界面
5. 添加邮件通知
6. 集成更多社交媒体平台

## 技术支持

遇到问题？检查这些资源：
- WordPress REST API: https://developer.wordpress.org/rest-api/
- Telegram Bot API: https://core.telegram.org/bots/api
- Vercel文档: https://vercel.com/docs
- Supabase文档: https://supabase.com/docs

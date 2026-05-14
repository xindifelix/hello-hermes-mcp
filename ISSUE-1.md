# Issue Template

**Title:** 请介绍该项目的功能

**Body:**
```
请介绍该项目的功能
```

---

## 创建方法

### 方法1: GitHub网页
访问 https://github.com/fubao/hello-hermes-mcp/issues/new 创建

### 方法2: GitHub CLI
```bash
gh auth login
gh issue create --repo fubao/hello-hermes-mcp --title "请介绍该项目的功能" --body "请介绍该项目的功能"
```

### 方法3: API (需配置token)
```bash
export GITHUB_TOKEN="your_token_here"
curl -X POST "https://api.github.com/repos/fubao/hello-hermes-mcp/issues" \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"请介绍该项目的功能","body":"请介绍该项目的功能"}'
```
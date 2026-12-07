#!/usr/bin/env bash
# 蛋燃助手 GitHub 维护脚本（令牌在仓库外的固定路径，绝不入库）
# 用法:
#   scripts/gh.sh push    # 提交全部变更并推送（推送后 Actions 自动构建）
#   scripts/gh.sh build   # 触发构建并轮询，成功后下载新 APK 到 dist/app-debug.apk
#   scripts/gh.sh status  # 查看最近一次构建状态
set -e
REPO="grras-gif/egg-arena-assistant"
TOKEN_FILE="/data/dsh/home/.gh_token_egg"
BRANCH="main"
DIST="/data/dsh/home/egg-arena/dist"

[ -f "$TOKEN_FILE" ] || { echo "❌ 令牌文件不存在: $TOKEN_FILE"; exit 1; }
GH=$(cat "$TOKEN_FILE")
api() { curl -s -H "Authorization: Bearer $GH" -H "Accept: application/vnd.github+json" "$@"; }

case "$1" in
  push)
    cd /data/dsh/home/egg-arena
    git add -A
    if git diff --cached --quiet; then echo "没有变更"; exit 0; fi
    git commit -q -m "维护更新: $(date '+%F %T')"
    git push -q "https://x-access-token:$GH@github.com/$REPO.git" "$BRANCH:$BRANCH"
    echo "✅ 已推送，Actions 将自动构建（约 5-8 分钟），用 scripts/gh.sh build 下载新 APK"
    ;;
  status)
    api "https://api.github.com/repos/$REPO/actions/runs?per_page=1" | node -e '
      let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{
        const r=JSON.parse(s).workflow_runs[0];
        console.log("run:",r.id,"| 状态:",r.status,"| 结论:",r.conclusion,"| 第",r.run_attempt,"次尝试 |",r.created_at)
      })'
    ;;
  build)
    echo "→ 触发 workflow_dispatch…"
    code=$(curl -s -o /dev/null -w "%{http_code}" -X POST \
      -H "Authorization: Bearer $GH" -H "Accept: application/vnd.github+json" \
      "https://api.github.com/repos/$REPO/actions/workflows/build-apk.yml/dispatches" \
      -d "{\"ref\":\"$BRANCH\"}")
    [ "$code" = "204" ] || { echo "❌ 触发失败 HTTP $code"; exit 1; }
    echo "→ 等待构建完成…"
    RUN=""
    for i in $(seq 1 10); do
      sleep 8
      RUN=$(api "https://api.github.com/repos/$REPO/actions/runs?per_page=1" | node -e '
        let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{
          const r=JSON.parse(s).workflow_runs[0];
          if(r.status==="queued"||r.status==="in_progress") console.log(r.id)
        })')
      [ -n "$RUN" ] && break
    done
    [ -n "$RUN" ] || { echo "❌ 未捕捉到运行"; exit 1; }
    echo "   run id: $RUN"
    for i in $(seq 1 40); do
      sleep 30
      ST=$(api "https://api.github.com/repos/$REPO/actions/runs/$RUN" | node -e '
        let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{
          const r=JSON.parse(s);console.log(r.status+"|"+r.conclusion)
        })')
      echo "   [$i] $ST"
      case "$ST" in completed*) break;; esac
    done
    case "$ST" in
      *success*)
        echo "→ 下载新 APK…"
        mkdir -p "$DIST"
        AID=$(api "https://api.github.com/repos/$REPO/actions/runs/$RUN/artifacts" | node -e '
          let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{console.log(JSON.parse(s).artifacts[0].id)})')
        curl -sL -H "Authorization: Bearer $GH" -o "$DIST/apk.zip" \
          "https://api.github.com/repos/$REPO/actions/artifacts/$AID/zip"
        node -e '
          const fs=require("fs"), zlib=require("zlib");
          const b=fs.readFileSync(process.argv[1]);
          let off=b.length-22;
          while(off>0 && !(b[off]===0x50&&b[off+1]===0x4b&&b[off+2]===0x05&&b[off+3]===0x06)) off--;
          const p0=b.readUInt32LE(off+16), count=b.readUInt16LE(off+10); let p=p0, e=null;
          for(let i=0;i<count;i++){
            const nl=b.readUInt16LE(p+28), el=b.readUInt16LE(p+30), cl=b.readUInt16LE(p+32);
            const name=b.slice(p+46,p+46+nl).toString();
            if(name.endsWith(".apk")) e={localOff:b.readUInt32LE(p+42), csize:b.readUInt32LE(p+20)};
            p+=46+nl+el+cl;
          }
          const lo=e.localOff, nl2=b.readUInt16LE(lo+26), el2=b.readUInt16LE(lo+28);
          const method=b.readUInt16LE(lo+8);
          const raw=b.slice(lo+30+nl2+el2, lo+30+nl2+el2+(b.readUInt32LE(lo+18)||e.csize));
          const apk=method===8?zlib.inflateRawSync(raw):Buffer.from(raw);
          fs.writeFileSync(process.argv[2], apk);
          console.log("✅ APK:", process.argv[2], (apk.length/1e6).toFixed(1)+"MB, magic:", JSON.stringify(apk.slice(0,3).toString()));
        ' "$DIST/apk.zip" "$DIST/app-debug.apk"
        rm -f "$DIST/apk.zip"
        ;;
      *) echo "❌ 构建未成功: $ST（用 scripts/gh.sh status 查看详情）"; exit 1 ;;
    esac
    ;;
  *)
    echo "用法: scripts/gh.sh push|build|status"
    ;;
esac

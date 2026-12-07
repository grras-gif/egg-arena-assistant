#!/bin/bash
# 等待 collect_priority 进程退出后，运行广度 OCR（130 条评分候选）
while for p in /proc/[0-9]*/cmdline; do c=$(tr '\0' ' ' < $p 2>/dev/null); case "$c" in *collect_priority*) break;; esac; done; do sleep 60; done
echo "priority done, starting collect_ocr" >> logs_chain.txt
node scripts/collect_ocr.mjs >> logs_ocr_broad.txt 2>&1

# ToDo Application

## 概要

Ubuntu Server上で構築したToDo管理アプリケーションです。

## 構成

- Ubuntu Server 22.04
- Docker
- Docker Compose
- Node.js
- Express
- MySQL
- GitHub

## 機能

- ToDo登録
- ToDo削除
- JSON保存
- MySQL保存

## インフラ構成

```text
Client
 ↓
Nginx
 ↓
Node.js(Container)
 ↓
MySQL(Container)
```

## 起動方法

```bash
docker-compose up -d
```

## 実装済み

・Dockerコンテナ化
・MySQL永続化ボリューム
・systemd自動起動
・PM2プロセス管理
・自動バックアップ
・GitHub管理

## 学習内容

- Linux
- Docker
- Git/GitHub
- Node.js
- MySQL
- systemd
- バックアップ

## 作成者

Shota Nakayama

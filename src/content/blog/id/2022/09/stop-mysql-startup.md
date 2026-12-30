---
title: Stop MySQL dari Start Up
pubDate: 2022-09-15
tags: 'notes'
---

Untuk menghentikan service MySQL supaya tidak otomatis dijalankan saat 
start up, gunakan perintah berikut

```bash
sudo systemctl disable mysql
```
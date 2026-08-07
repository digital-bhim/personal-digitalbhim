@echo off
cd /d "%~dp0"
npm.cmd run dev > start-local.out.log 2> start-local.err.log

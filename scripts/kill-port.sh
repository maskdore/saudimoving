#!/bin/bash

# Script to kill processes using specific ports
# Usage: ./kill-port.sh [port_number]

if [ -z "$1" ]; then
  echo "Please specify a port number"
  echo "Usage: ./kill-port.sh [port_number]"
  exit 1
fi

PORT=$1
echo "Looking for processes using port $PORT..."

# For macOS
if [[ "$OSTYPE" == "darwin"* ]]; then
  PID=$(lsof -ti tcp:$PORT)
  if [ -z "$PID" ]; then
    echo "No process found using port $PORT"
    exit 0
  fi
  echo "Found process $PID using port $PORT. Killing..."
  kill -9 $PID
  echo "Process killed"
# For Linux
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
  PID=$(netstat -tlnp 2>/dev/null | grep ":$PORT " | awk '{print $7}' | cut -d'/' -f1)
  if [ -z "$PID" ]; then
    echo "No process found using port $PORT"
    exit 0
  fi
  echo "Found process $PID using port $PORT. Killing..."
  kill -9 $PID
  echo "Process killed"
else
  echo "Unsupported operating system"
  exit 1
fi 
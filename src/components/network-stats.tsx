"use client"
import { useEffect, useState } from "react"
import { ArrowDownTrayIcon, ArrowUpTrayIcon } from "@heroicons/react/24/solid"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const si = require("systeminformation")

export default function NetworkStats() {
  const [stats, setStats] = useState({ rx: 0, tx: 0 })

  useEffect(() => {
    let prevRx = 0,
      prevTx = 0
    const timer = setInterval(async () => {
      const { rx_bytes, tx_bytes } = await si.networkStats()
      const rx = rx_bytes - prevRx
      const tx = tx_bytes - prevTx
      prevRx = rx_bytes
      prevTx = tx_bytes
      setStats({ rx: Math.max(rx, 0), tx: Math.max(tx, 0) })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const fmt = (bytes: number) =>
    `${(bytes / 1024 / 1024).toFixed(2)} MB/s`

  return (
    <Card className="w-72">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ArrowDownTrayIcon className="w-5 h-5" />
          Network Monitor
          <ModeToggle />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-between">
          <span>Download</span>
          <span>{fmt(stats.rx)}</span>
        </div>
        <div className="flex justify-between">
          <span>Upload</span>
          <span>{fmt(stats.tx)}</span>
        </div>
      </CardContent>
    </Card>
  )
}
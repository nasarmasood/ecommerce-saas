"use client";

import { useState } from "react";
import StatCard from "@/components/dashboard/cards/StatCard";

export default function DashboardOverview() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Dashboard Overview</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Sales" value="$12,450" change="+12%" positive />
        <StatCard title="Orders" value="156" change="+8%" positive />
        <StatCard title="Customers" value="1,234" change="+24%" positive />
        <StatCard title="Products" value="48" change="-2%" positive={false} />
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Orders</h2>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-foreground">Order #{1000 + i}</p>
                  <p className="text-sm text-muted-foreground">2 items • $124.00</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-status-success/10 text-status-success text-sm font-medium rounded-full">
                Completed
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

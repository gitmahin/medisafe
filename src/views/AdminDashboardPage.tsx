"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  LayoutDashboard,
  FileCheck2,
  Building2,
} from "lucide-react";
import {
  MONOGRAPH_REVIEW_QUEUE,
  MonographReviewItem,
  REGIONAL_PHARMACY_COVERAGE,
} from "@/src/data/adminMetrics";
import { EMERGENCY_DISPATCHES } from "@/src/data/pharmacies";
import {
  InteractionClassChart,
  RegistryActivityChart,
} from "@/src/components/admin/AdminCharts";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";

type AdminSection = "overview" | "queue" | "pharmacies";

export function AdminDashboardPage() {
  const [activeSection, setActiveSection] = useState<AdminSection>("overview");
  const [queue, setQueue] = useState<MonographReviewItem[]>(MONOGRAPH_REVIEW_QUEUE);
  const [searchQueue, setSearchQueue] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const [newName, setNewName] = useState("");
  const [newAtc, setNewAtc] = useState("");
  const [newRegion, setNewRegion] = useState("Global");
  const [newSource, setNewSource] = useState("FDA DailyMed");

  const updateStatus = (id: string, status: MonographReviewItem["status"]) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleAddMonograph = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newAtc.trim()) return;
    const created: MonographReviewItem = {
      id: `REV-${1095 + queue.length}`,
      medicineName: newName.trim(),
      atcCode: newAtc.trim().toUpperCase(),
      region: newRegion,
      regulatorySource: newSource,
      submittedBy: "Clinical Editorial Desk",
      status: "Pending Review",
      updatedAt: "2026-12-04",
    };
    setQueue((prev) => [created, ...prev]);
    setNewName("");
    setNewAtc("");
    setDialogOpen(false);
  };

  const filteredQueue = queue.filter(
    (item) =>
      item.medicineName.toLowerCase().includes(searchQueue.toLowerCase()) ||
      item.atcCode.toLowerCase().includes(searchQueue.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-[1600px] flex-col lg:flex-row">
        <aside className="w-full border-b border-border bg-card p-4 lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r lg:min-h-[calc(100vh-4rem)]">
          <div className="mb-3 px-2 text-xs font-medium text-muted-foreground">
            Clinical Operations
          </div>
          <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col">
            <button
              type="button"
              onClick={() => setActiveSection("overview")}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeSection === "overview"
                  ? "bg-secondary font-medium text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
              }`}
            >
              <LayoutDashboard className="h-4 w-4" strokeWidth={1.5} />
              <span>Registry Overview</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("queue")}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeSection === "queue"
                  ? "bg-secondary font-medium text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
              }`}
            >
              <FileCheck2 className="h-4 w-4" strokeWidth={1.5} />
              <span>Monograph Queue</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("pharmacies")}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeSection === "pharmacies"
                  ? "bg-secondary font-medium text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
              }`}
            >
              <Building2 className="h-4 w-4" strokeWidth={1.5} />
              <span>Pharmacy &amp; Blood Relay</span>
            </button>
          </nav>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs text-muted-foreground">
                Admin Console / {activeSection === "overview" ? "Registry Overview" : activeSection === "queue" ? "Monograph Queue" : "Pharmacy & Blood Relay"}
              </div>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                Clinical Registry Administration
              </h1>
            </div>

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4" strokeWidth={1.5} />
                  <span>Add Monograph Draft</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Submit Monograph Draft</DialogTitle>
                  <DialogDescription>
                    Add a medicine record to the pharmacist verification queue.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddMonograph} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="draft-name">Generic &amp; strength</Label>
                    <Input
                      id="draft-name"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Sertraline HCl 50 mg"
                      required
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="draft-atc">ATC code</Label>
                      <Input
                        id="draft-atc"
                        value={newAtc}
                        onChange={(e) => setNewAtc(e.target.value)}
                        placeholder="e.g. N06AB06"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="draft-region">Target region</Label>
                      <Input
                        id="draft-region"
                        value={newRegion}
                        onChange={(e) => setNewRegion(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="draft-source">Primary regulatory reference</Label>
                    <Input
                      id="draft-source"
                      value={newSource}
                      onChange={(e) => setNewSource(e.target.value)}
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Queue for Verification</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="text-xs text-muted-foreground">Verified Global Monographs</div>
              <div className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
                18,420
              </div>
              <div className="mt-1 text-xs text-emerald-700">+240 vs last month</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="text-xs text-muted-foreground">Monthly Safety Checks</div>
              <div className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
                38,600
              </div>
              <div className="mt-1 text-xs text-emerald-700">+15.6% vs last month</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="text-xs text-muted-foreground">Connected Pharmacies</div>
              <div className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
                19,130
              </div>
              <div className="mt-1 text-xs text-muted-foreground">95.2% live stock sync</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="text-xs text-muted-foreground">Pending Monograph Reviews</div>
              <div className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
                {queue.filter((q) => q.status !== "Verified").length}
              </div>
              <div className="mt-1 text-xs text-amber-700">Requires PharmD sign-off</div>
            </div>
          </div>

          {activeSection === "overview" && (
            <div className="grid gap-6 xl:grid-cols-12">
              <div className="xl:col-span-7">
                <RegistryActivityChart />
              </div>
              <div className="xl:col-span-5">
                <InteractionClassChart />
              </div>
            </div>
          )}

          {(activeSection === "overview" || activeSection === "queue") && (
            <div className="rounded-xl border border-border bg-card p-6 space-y-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-base font-semibold text-foreground">
                    Monograph Verification Queue
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Review regulatory label updates before publishing to the public registry
                  </p>
                </div>
                <Input
                  value={searchQueue}
                  onChange={(e) => setSearchQueue(e.target.value)}
                  placeholder="Filter by medicine or ATC"
                  className="sm:w-64"
                />
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medicine</TableHead>
                    <TableHead>ATC</TableHead>
                    <TableHead>Regulatory Source</TableHead>
                    <TableHead>Reviewer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredQueue.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="font-medium text-foreground">{item.medicineName}</div>
                        <div className="text-xs text-muted-foreground">
                          {item.region} · Updated {item.updatedAt}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs tabular-nums text-foreground">
                        {item.atcCode}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {item.regulatorySource}
                      </TableCell>
                      <TableCell className="text-xs text-foreground">
                        {item.submittedBy}
                      </TableCell>
                      <TableCell>
                        {item.status === "Verified" ? (
                          <Badge variant="success">
                            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            Verified
                          </Badge>
                        ) : item.status === "Flagged Update" ? (
                          <Badge variant="destructive">
                            <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.5} />
                            Flagged Update
                          </Badge>
                        ) : (
                          <Badge variant="warning">
                            <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                            Pending Review
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center gap-2">
                          {item.status !== "Verified" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateStatus(item.id, "Verified")}
                            >
                              Approve
                            </Button>
                          )}
                          {item.status !== "Flagged Update" && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => updateStatus(item.id, "Flagged Update")}
                            >
                              Flag
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {(activeSection === "overview" || activeSection === "pharmacies") && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-7">
                <h2 className="text-base font-semibold text-foreground mb-4">
                  Regional Pharmacy Stock Coverage
                </h2>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Region</TableHead>
                      <TableHead className="text-right">Verified Pharmacies</TableHead>
                      <TableHead className="text-right">Live Sync Rate</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {REGIONAL_PHARMACY_COVERAGE.map((row) => (
                      <TableRow key={row.region}>
                        <TableCell className="font-medium text-foreground">{row.region}</TableCell>
                        <TableCell className="text-right tabular-nums text-foreground">
                          {row.verifiedPharmacies.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right tabular-nums text-emerald-700">
                          {row.stockSyncRate.toFixed(1)}%
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5">
                <h2 className="text-base font-semibold text-foreground mb-4">
                  Active Emergency Blood &amp; Critical Relays
                </h2>
                <div className="space-y-3">
                  {EMERGENCY_DISPATCHES.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-lg border border-border bg-background p-3.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground tabular-nums">{req.id}</span>
                        <Badge variant="destructive" className="tabular-nums">
                          ETA {req.etaMinutes} min
                        </Badge>
                      </div>
                      <div className="mt-1 text-sm font-medium text-foreground">{req.item}</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {req.facility} · {req.courierStatus}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

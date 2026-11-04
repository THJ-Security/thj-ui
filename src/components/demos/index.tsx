"use client";

import * as React from "react";
import { IconDotsVertical, IconDownload, IconTrash } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Field, SelectField } from "@/components/ui/field";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function ButtonDemo() {
  return (
    <>
      <Button>Primary</Button>
      <Button variant="destructive">Freeze account</Button>
      <Button variant="outline">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button size="sm">Small</Button>
      <Button disabled>Disabled</Button>
    </>
  );
}

function InputDemo() {
  return <Input placeholder="Search accounts" className="w-64" />;
}

function LabelDemo() {
  return (
    <div className="w-64 space-y-2">
      <Label htmlFor="d-amt">Amount</Label>
      <Input id="d-amt" placeholder="0.00" />
    </div>
  );
}

function FieldDemo() {
  return (
    <div className="w-72">
      <Field id="d-iban" label="IBAN" hint="18 digits, no spaces">
        <Input id="d-iban" placeholder="MN..." />
      </Field>
    </div>
  );
}

function SelectDemo() {
  const [v, setV] = React.useState("khan");
  return (
    <div className="w-64">
      <Select value={v} onValueChange={setV}>
        <SelectTrigger>
          <SelectValue placeholder="Bank" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="khan">Khan Bank</SelectItem>
          <SelectItem value="state">State Bank</SelectItem>
          <SelectItem value="golomt">Golomt</SelectItem>
          <SelectItem value="tdb">TDB</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function SelectFieldDemo() {
  const [v, setV] = React.useState("all");
  return (
    <div className="w-72">
      <SelectField
        id="d-sev"
        label="Severity"
        value={v}
        onChange={setV}
        options={[
          { value: "all", label: "All" },
          { value: "critical", label: "Critical" },
          { value: "high", label: "High" },
          { value: "low", label: "Low" },
        ]}
      />
    </div>
  );
}

function CheckboxDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="d-chk" defaultChecked />
      <Label htmlFor="d-chk">Only accounts seen this week</Label>
    </div>
  );
}

function SwitchDemo() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="d-sw" defaultChecked />
      <Label htmlFor="d-sw">Live polling</Label>
    </div>
  );
}

function BadgeDemo() {
  return (
    <>
      <Badge>Neutral</Badge>
      <Badge variant="destructive">In use</Badge>
      <Badge variant="medium">Stale</Badge>
      <Badge variant="low">Fresh</Badge>
      <Badge variant="outline">Manual</Badge>
    </>
  );
}

function CardDemo() {
  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Khan Bank · 5062xxxx</CardTitle>
        <CardDescription>Seen 2 minutes ago</CardDescription>
      </CardHeader>
      <CardContent className="text-[13px] text-paper-dim">
        24 rotations in the last day across 3 sites.
      </CardContent>
    </Card>
  );
}

function TableDemo() {
  const rows = [
    { site: "ajnai", bank: "Khan", acct: "5062194229", state: "fresh" },
    { site: "pokerkings", bank: "Khan", acct: "5252194229", state: "stale" },
    { site: "mcu", bank: "State", acct: "4011889900", state: "fresh" },
  ];
  return (
    <div className="w-full max-w-xl">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Site</TableHead>
            <TableHead>Bank</TableHead>
            <TableHead>Account</TableHead>
            <TableHead>State</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.site}>
              <TableCell>{r.site}</TableCell>
              <TableCell>{r.bank}</TableCell>
              <TableCell className="mono tnum">{r.acct}</TableCell>
              <TableCell>
                <Badge variant={r.state === "fresh" ? "low" : "medium"}>{r.state}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function AvatarDemo() {
  return (
    <>
      <Avatar><AvatarFallback>AB</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>KR</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>TG</AvatarFallback></Avatar>
    </>
  );
}

function ProgressDemo() {
  const [v, setV] = React.useState(12);
  React.useEffect(() => {
    const t = setInterval(() => setV((p) => (p >= 100 ? 12 : p + 11)), 900);
    return () => clearInterval(t);
  }, []);
  return <Progress value={v} className="w-72" />;
}

function SeparatorDemo() {
  return (
    <div className="flex items-center gap-3 text-[13px] text-paper-dim">
      <span>Sites</span>
      <Separator orientation="vertical" className="h-4" />
      <span>Channels</span>
      <Separator orientation="vertical" className="h-4" />
      <span>Holders</span>
    </div>
  );
}

function SkeletonDemo() {
  return (
    <div className="w-72 space-y-3">
      <Skeleton className="h-6 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  );
}

function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Freeze this account?</DialogTitle>
          <DialogDescription>It will be marked in use across every site.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="ghost">Cancel</Button>
          <Button variant="destructive">Freeze</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Last polled 2 minutes ago</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Filters</Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="space-y-3">
          <div className="meta">Period</div>
          <div className="flex items-center gap-2"><Checkbox id="p1" defaultChecked /><Label htmlFor="p1">Last 24 hours</Label></div>
          <div className="flex items-center gap-2"><Checkbox id="p2" /><Label htmlFor="p2">Last 7 days</Label></div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon"><IconDotsVertical /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem><IconDownload /> Export</DropdownMenuItem>
        <DropdownMenuItem><IconTrash /> Remove</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function TabsDemo() {
  return (
    <Tabs defaultValue="sites" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="sites">Sites</TabsTrigger>
        <TabsTrigger value="channels">Channels</TabsTrigger>
        <TabsTrigger value="holders">Holders</TabsTrigger>
      </TabsList>
      <TabsContent value="sites" className="pt-4 text-[13px] text-paper-dim">85 poker sites tracked.</TabsContent>
      <TabsContent value="channels" className="pt-4 text-[13px] text-paper-dim">12 Telegram channels harvested.</TabsContent>
      <TabsContent value="holders" className="pt-4 text-[13px] text-paper-dim">178k account holders on record.</TabsContent>
    </Tabs>
  );
}

export const DEMOS: Record<string, React.ComponentType> = {
  button: ButtonDemo,
  input: InputDemo,
  label: LabelDemo,
  field: FieldDemo,
  select: SelectDemo,
  "select-field": SelectFieldDemo,
  checkbox: CheckboxDemo,
  switch: SwitchDemo,
  badge: BadgeDemo,
  card: CardDemo,
  table: TableDemo,
  avatar: AvatarDemo,
  progress: ProgressDemo,
  separator: SeparatorDemo,
  skeleton: SkeletonDemo,
  dialog: DialogDemo,
  tooltip: TooltipDemo,
  popover: PopoverDemo,
  "dropdown-menu": DropdownMenuDemo,
  tabs: TabsDemo,
};

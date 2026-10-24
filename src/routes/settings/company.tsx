import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Upload, Save } from "lucide-react";
import { Button, Card, Field, Input, PageHeader, Select, Textarea, meta } from "@/components/kit";
import { company } from "@/lib/data";

export const Route = createFileRoute("/settings/company")({
  head: () => meta("Company Settings", "Company profile, banking and document settings."),
  component: CompanySettings,
});

function CompanySettings() {
  const [logo, setLogo] = useState<string | null>(null);
  return (
    <>
      <PageHeader title="Company Settings" subtitle="These details appear on every document you issue." actions={<Button><Save className="h-4 w-4" />Save changes</Button>} />
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <Card title="Company logo">
          <label className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed p-6 text-center transition hover:border-ring hover:bg-primary-soft">
            {logo ? <img src={logo} alt="Company logo" className="h-24 w-24 rounded-lg object-contain" /> : <span className="grid h-24 w-24 place-items-center rounded-lg bg-primary-soft text-primary"><Upload className="h-6 w-6" /></span>}
            <span className="text-sm font-medium">Click to upload</span>
            <span className="text-xs text-muted-foreground">PNG or JPG, up to 2 MB</span>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) setLogo(URL.createObjectURL(f)); }} />
          </label>
        </Card>
        <div className="space-y-6">
          <Card title="Company information">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Company name" className="md:col-span-2"><Input defaultValue={company.name} /></Field>
              <Field label="Registration no."><Input defaultValue={company.regNo} /></Field>
              <Field label="SST no."><Input defaultValue={company.sstNo} /></Field>
              <Field label="Address" className="md:col-span-2"><Textarea defaultValue={company.address} /></Field>
              <Field label="Phone"><Input defaultValue={company.phone} /></Field>
              <Field label="Email"><Input defaultValue={company.email} /></Field>
              <Field label="Website"><Input defaultValue={company.website} /></Field>
            </div>
          </Card>
          <Card title="Banking information">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Bank name"><Input defaultValue={company.bank} /></Field>
              <Field label="SWIFT code"><Input defaultValue={company.swift} /></Field>
              <Field label="Account name"><Input defaultValue={company.accountName} /></Field>
              <Field label="Account number"><Input defaultValue={company.accountNo} className="font-mono" /></Field>
            </div>
          </Card>
          <Card title="Document settings">
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Quotation prefix"><Input defaultValue="QT-" /></Field>
              <Field label="Invoice prefix"><Input defaultValue="INV-" /></Field>
              <Field label="Receipt prefix"><Input defaultValue="RC-" /></Field>
              <Field label="Delivery order prefix"><Input defaultValue="DO-" /></Field>
              <Field label="Currency"><Select options={["MYR (RM)", "SGD (S$)", "USD ($)"]} /></Field>
              <Field label="Default SST rate"><Select options={["10%", "8%", "6%", "0%"]} /></Field>
              <Field label="Payment terms"><Select options={["14 days", "7 days", "30 days", "Cash on delivery"]} /></Field>
              <Field label="Default footer note" className="md:col-span-3"><Textarea defaultValue="Thank you for your business. Goods sold are not returnable." /></Field>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

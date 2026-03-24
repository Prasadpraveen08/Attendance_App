import { AttendanceRecord } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Camera, QrCode, Pencil } from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const statusStyles: Record<string, string> = {
  present: "bg-success/10 text-success border-success/20",
  absent: "bg-destructive/10 text-destructive border-destructive/20",
  late: "bg-warning/10 text-warning border-warning/20",
};

const methodIcons: Record<string, React.ReactNode> = {
  face: <Camera size={14} />,
  qr: <QrCode size={14} />,
  manual: <Pencil size={14} />,
};

interface Props {
  records: AttendanceRecord[];
}

export default function AttendanceTable({ records }: Props) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Student</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Roll No</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Time</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Method</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((r) => (
            <TableRow key={r.id}>
              <TableCell className="font-medium">{r.studentName}</TableCell>
              <TableCell className="text-muted-foreground">{r.rollNo}</TableCell>
              <TableCell className="text-muted-foreground">{r.time}</TableCell>
              <TableCell>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  {methodIcons[r.method]}
                  <span className="capitalize">{r.method}</span>
                </span>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={`capitalize ${statusStyles[r.status]}`}>
                  {r.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

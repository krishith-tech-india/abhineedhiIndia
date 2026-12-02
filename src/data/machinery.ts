import { readFileSync } from "node:fs";
import { join } from "node:path";

type Measurement = { label: string; value: string; wide?: boolean };

export type MachineryRecord = {
  number: string;
  name: string;
  make: string;
  measurements: Measurement[];
  capacity: string;
  quantity: string;
};

const categories = [
  { id: "vmc", title: "Vertical machining centres", label: "VMC", match: /^VMC\b/i },
  { id: "edm", title: "Electrical discharge machining", label: "EDM", match: /^EDM\b/i },
  { id: "wire-cutting", title: "Wire cutting", label: "Wire cutting", match: /^WIRE[ -]?CUT\b/i },
  { id: "milling-boring", title: "Milling and boring", label: "Milling & boring", match: /^(?:M1TR|JIG BORING)\b/i },
  { id: "drilling-tapping", title: "Drilling and tapping", label: "Drilling & tapping", match: /^(?:RADIAL DRILLING|TAPPING)\b/i },
  { id: "turning", title: "Turning", label: "Turning", match: /^LATHE\b/i },
  { id: "grinding", title: "Grinding", label: "Grinding", match: /GR(?:IND|ID)ING\b/i },
  { id: "inspection", title: "Inspection", label: "Inspection", match: /^(?:SCANNING|CMM)\b/i },
  { id: "tool-room-support", title: "Tool room support", label: "Tool room support", match: /^(?:EJECTION PIN CUTTING|LASER MARKING|SPOTTING)\b/i },
];

const specialMeasurements = [
  { label: "Cutting length", match: /^EJECTION PIN CUTTING\b/i },
  { label: "Field of view", match: /^SCANNING\b/i },
  { label: "Tonnage", match: /^SPOTTING\b/i },
];

export function machineryRows(): MachineryRecord[] {
  const csv = readFileSync(join(process.cwd(), "src/data/machinery.csv"), "utf8");
  const [, ...rows] = csv.trim().split(/\r?\n/);
  return rows.map((row) => {
    const fields = row.match(/(?:^|,)(?:"(?:[^"]|"")*"|[^,]*)/g);
    if (fields?.length !== 8) throw new Error(`Expected eight machinery fields in row: ${row}`);
    const [number, name, make, x, y, z, capacity, quantity] = fields.map((field, index) => {
      const value = index === 0 ? field : field.slice(1);
      return value.replace(/^"|"$/g, "").replace(/""/g, '"').trim();
    });
    const special = specialMeasurements.find(({ match }) => match.test(name));
    const measurements = special && x && !y && !z
      ? [{ label: special.label, value: x, wide: true }]
      : [
          { label: "X-axis", value: x },
          { label: "Y-axis", value: y },
          { label: "Z-axis", value: z },
        ].filter(({ value }) => value);

    return { number, name, make, measurements, capacity, quantity };
  });
}

export function machineryGroups(rows: MachineryRecord[]) {
  const groups = categories.map((category) => ({ ...category, machines: [] as MachineryRecord[] }));
  const other = { id: "other-equipment", title: "Other equipment", label: "Other equipment", machines: [] as MachineryRecord[] };

  for (const machine of rows) {
    const group = groups.find(({ match }) => match.test(machine.name)) ?? other;
    group.machines.push(machine);
  }

  return [...groups, other].filter(({ machines }) => machines.length);
}

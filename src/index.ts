#!/usr/bin/env node

import * as fs from "fs";
import * as path from "path";
import * as os from "os";
import { Command } from "commander";

const WORKLOG_PATH = path.join(os.homedir(), "WORKLOG.md");

function getTimestamp(): string {
  const now = new Date();
  return now.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function getDateHeader(): string {
  const now = new Date();
  return now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function appendEntry(entry: string): void {
  const timestamp = getTimestamp();
  const dateHeader = getDateHeader();
  const line = `- [${timestamp}] ${entry}\n`;

  if (!fs.existsSync(WORKLOG_PATH)) {
    fs.writeFileSync(WORKLOG_PATH, `# Work Log\n\n## ${dateHeader}\n\n`);
  }

  const contents = fs.readFileSync(WORKLOG_PATH, "utf-8");

  if (!contents.includes(`## ${dateHeader}`)) {
    fs.appendFileSync(WORKLOG_PATH, `\n## ${dateHeader}\n\n`);
  }

  fs.appendFileSync(WORKLOG_PATH, line);
  console.log(`✓ marked: ${entry}`);
}

function getTodayEntries(): void {
  if (!fs.existsSync(WORKLOG_PATH)) {
    console.log("No entries yet.");
    return;
  }

  const dateHeader = getDateHeader();
  const contents = fs.readFileSync(WORKLOG_PATH, "utf-8");
  const sections = contents.split(/\n## /);
  const todaySection = sections.find((s) => s.startsWith(dateHeader));

  if (!todaySection) {
    console.log("No entries today.");
    return;
  }

  console.log(`\n## ${todaySection.trim()}\n`);
}

function getWeekEntries(): void {
  if (!fs.existsSync(WORKLOG_PATH)) {
    console.log("No entries yet.");
    return;
  }

  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const contents = fs.readFileSync(WORKLOG_PATH, "utf-8");
  const sections = contents.split(/\n## /).filter(Boolean);

  const weekSections = sections.filter((s) => {
    const headerLine = s.split("\n")[0].replace("# Work Log", "").trim();
    if (!headerLine) return false;
    const sectionDate = new Date(headerLine);
    return sectionDate >= startOfWeek;
  });

  if (weekSections.length === 0) {
    console.log("No entries this week.");
    return;
  }

  weekSections.forEach((s) => console.log(`\n## ${s.trim()}\n`));
}

// --- main ---

const program = new Command();

program
  .name("mark")
  .description("a simple work log")
  .version("1.0.0");

program
  .command("add <entry...>")
  .description("log an entry")
  .action((entry: string[]) => {
    appendEntry(entry.join(" "));
  });

program
  .command("today")
  .description("show today's entries")
  .action(getTodayEntries);

program
  .command("week")
  .description("show this week's entries")
  .action(getWeekEntries);

program
  .command("file")
  .description("print path to your WORKLOG.md")
  .action(() => console.log(WORKLOG_PATH));

// default command — no subcommand, just `mark "entry"`
if (process.argv.slice(2).length > 0 && !process.argv[2].startsWith("-") && !["add", "today", "week", "file"].includes(process.argv[2])) {
  appendEntry(process.argv.slice(2).join(" "));
} else {
  program.parse(process.argv);
}
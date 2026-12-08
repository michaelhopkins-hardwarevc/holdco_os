import { describe, expect, it } from "vitest";
import { canExport, canOpenNav, canSeeMoney, isManagerRole } from "@/lib/access";

describe("canSeeMoney", () => {
  it("lets owners and admins see rates and dollars", () => {
    expect(canSeeMoney("owner")).toBe(true);
    expect(canSeeMoney("admin")).toBe(true);
  });
  it("hides rates and dollars from everyone else", () => {
    for (const role of ["manager", "staff", "viewer", "lp", "member", "", null, undefined]) {
      expect(canSeeMoney(role)).toBe(false);
    }
  });
});

describe("isManagerRole", () => {
  it("matches owner, admin and manager only", () => {
    expect(isManagerRole("owner")).toBe(true);
    expect(isManagerRole("admin")).toBe(true);
    expect(isManagerRole("manager")).toBe(true);
    expect(isManagerRole("staff")).toBe(false);
    expect(isManagerRole(null)).toBe(false);
  });
});

describe("canOpenNav", () => {
  it("keeps staff out of the money pages and the manager pages", () => {
    for (const href of ["/invoices", "/expenses", "/approvals", "/queue", "/crosswalks"]) {
      expect(canOpenNav(href, "staff")).toBe(false);
    }
  });
  it("gives staff the pages they log time from", () => {
    for (const href of ["/dashboard", "/timesheet", "/assignments", "/projects", "/connections"]) {
      expect(canOpenNav(href, "staff")).toBe(true);
    }
  });
  it("gives a manager the review pages but not the money pages", () => {
    expect(canOpenNav("/approvals", "manager")).toBe(true);
    expect(canOpenNav("/queue", "manager")).toBe(true);
    expect(canOpenNav("/invoices", "manager")).toBe(false);
    expect(canOpenNav("/expenses", "manager")).toBe(false);
  });
  it("gives owners and admins everything", () => {
    for (const href of ["/invoices", "/expenses", "/approvals", "/queue", "/import"]) {
      expect(canOpenNav(href, "owner")).toBe(true);
      expect(canOpenNav(href, "admin")).toBe(true);
    }
  });
});

describe("canExport", () => {
  it("blocks every export that carries rates or dollars for non-admins", () => {
    for (const type of ["projects", "resources", "expenses", "invoices", "time-entries", "weekly-time"]) {
      expect(canExport(type, "staff")).toBe(false);
      expect(canExport(type, "manager")).toBe(false);
      expect(canExport(type, "admin")).toBe(true);
    }
  });
  it("leaves the exports with no money open to any member", () => {
    expect(canExport("clients", "staff")).toBe(true);
    expect(canExport("indirect-codes", "staff")).toBe(true);
  });
});

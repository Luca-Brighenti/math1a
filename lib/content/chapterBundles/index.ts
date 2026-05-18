import type { ChapterContentBundle } from "../types";

export async function loadChapterContentBundle(
  chapterCode: string
): Promise<ChapterContentBundle> {
  switch (chapterCode) {
    case "A0":
      return import("./A0").then((module) => module.chapterContentBundle);
    case "A1":
      return import("./A1").then((module) => module.chapterContentBundle);
    case "A2":
      return import("./A2").then((module) => module.chapterContentBundle);
    case "A3":
      return import("./A3").then((module) => module.chapterContentBundle);
    case "A4":
      return import("./A4").then((module) => module.chapterContentBundle);
    case "A5":
      return import("./A5").then((module) => module.chapterContentBundle);
    case "C0":
      return import("./C0").then((module) => module.chapterContentBundle);
    case "C1":
      return import("./C1").then((module) => module.chapterContentBundle);
    case "C2":
      return import("./C2").then((module) => module.chapterContentBundle);
    case "C3":
      return import("./C3").then((module) => module.chapterContentBundle);
    case "C4":
      return import("./C4").then((module) => module.chapterContentBundle);
    case "C5":
      return import("./C5").then((module) => module.chapterContentBundle);
    case "C6":
      return import("./C6").then((module) => module.chapterContentBundle);
    case "C7":
      return import("./C7").then((module) => module.chapterContentBundle);
    case "C8":
      return import("./C8").then((module) => module.chapterContentBundle);
    case "C9":
      return import("./C9").then((module) => module.chapterContentBundle);
    case "C10":
      return import("./C10").then((module) => module.chapterContentBundle);
    case "R1":
      return import("./R1").then((module) => module.chapterContentBundle);
    default:
      return import("./A1").then((module) => module.chapterContentBundle);
  }
}

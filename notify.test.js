import { test, expect, vi } from "vitest";
import { notifyIfHundred, createGmailSender, RECIPIENT } from "./notify.js";
import { add, multiply } from "./math.js";

test("sender Tillykke-mail når resultatet er 100", async () => {
  const send = vi.fn().mockResolvedValue({});
  const sent = await notifyIfHundred(multiply(10, 10), send, "multiply");
  expect(sent).toBe(true);
  expect(send).toHaveBeenCalledOnce();
  expect(send).toHaveBeenCalledWith({
    to: RECIPIENT,
    subject: "Tillykke",
    text: "multiply gav resultatet 100.",
  });
});

test("sender ikke mail når resultatet ikke er 100", async () => {
  const send = vi.fn();
  expect(await notifyIfHundred(add(2, 40), send)).toBe(false);
  expect(send).not.toHaveBeenCalled();
});

test("gør ingenting uden en sende-funktion", async () => {
  expect(await notifyIfHundred(100, null)).toBe(false);
});

test("createGmailSender returnerer null uden login", () => {
  expect(createGmailSender({ user: "", pass: "" })).toBeNull();
});

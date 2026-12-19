// Doğrulama kurallarının testleri.
import { describe, expect, test } from "vitest";
import { validateEvent, validateRegistration } from "@/lib/validation";
import { validAttendee, validEvent } from "./helpers";

const CAPACITY_ERROR = "Kontenjan 1 veya daha büyük bir tam sayı olmalı.";

function validateTestEvent(fields: Record<string, unknown> = {}) {
  return validateEvent({ ...validEvent, ...fields }, "2030-05-20");
}

function eventErrors(fields: Record<string, unknown>): string[] {
  const result = validateTestEvent(fields);
  return result.ok ? [] : result.errors;
}

function registrationErrors(fields: Record<string, unknown>): string[] {
  const result = validateRegistration({ ...validAttendee, ...fields });
  return result.ok ? [] : result.errors;
}

describe("etkinlik doğrulama", () => {
  test("geçerli etkinlik kabul edilir", () => {
    expect(validateTestEvent()).toEqual({ ok: true, value: validEvent });
  });

  test("formdan metin olarak gelen kontenjan sayıya çevrilir", () => {
    const result = validateTestEvent({ capacity: "25" });
    expect(result).toMatchObject({ ok: true, value: { capacity: 25 } });
  });

  test("başlığın başındaki ve sonundaki boşluklar silinir", () => {
    const result = validateTestEvent({ title: "  Atölye  " });
    expect(result).toMatchObject({ ok: true, value: { title: "Atölye" } });
  });

  test.each(["", "   ", undefined])("boş başlık reddedilir: %j", (title) => {
    expect(eventErrors({ title })).toEqual(["Başlık boş olamaz."]);
  });

  test("boş yer reddedilir", () => {
    expect(eventErrors({ location: "" })).toEqual(["Yer boş olamaz."]);
  });

  test.each(["", "yarın", "2030-13-01", "2030-02-30"])(
    "geçersiz tarih reddedilir: %j",
    (date) => {
      expect(eventErrors({ date })).toEqual(["Geçerli bir tarih girin."]);
    },
  );

  test("geçmiş tarih reddedilir", () => {
    expect(eventErrors({ date: "2030-05-19" })).toEqual([
      "Etkinlik tarihi bugünden önce olamaz.",
    ]);
  });

  test.each(["2030-05-20", "2030-05-21"])(
    "bugün ve gelecek tarihler kabul edilir: %s",
    (date) => {
      expect(eventErrors({ date })).toEqual([]);
    },
  );

  test("kontenjan 1 olabilir", () => {
    expect(eventErrors({ capacity: 1 })).toEqual([]);
  });

  test.each([0, -5, 2.5, "", "çok", null])(
    "geçersiz kontenjan reddedilir: %j",
    (capacity) => {
      expect(eventErrors({ capacity })).toEqual([CAPACITY_ERROR]);
    },
  );

  test("birden fazla hata birlikte döner", () => {
    expect(eventErrors({ title: "", capacity: 0 })).toEqual([
      "Başlık boş olamaz.",
      CAPACITY_ERROR,
    ]);
  });
});

describe("katılımcı doğrulama", () => {
  test("geçerli katılımcı kabul edilir", () => {
    expect(validateRegistration(validAttendee)).toEqual({
      ok: true,
      value: validAttendee,
    });
  });

  test("boş ad soyad reddedilir", () => {
    expect(registrationErrors({ fullName: " " })).toEqual([
      "Ad soyad boş olamaz.",
    ]);
  });

  test("boş e-posta reddedilir", () => {
    expect(registrationErrors({ email: "" })).toEqual(["E-posta boş olamaz."]);
  });

  test.each(["deneme", "deneme@", "@example.com", "a b@example.com"])(
    "biçimi hatalı e-posta reddedilir: %j",
    (email) => {
      expect(registrationErrors({ email })).toEqual([
        "Geçerli bir e-posta adresi girin.",
      ]);
    },
  );
});

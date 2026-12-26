import { luhnCheck, getCardSystem, validateCard } from "../card-validator";

describe("luhnCheck", () => {
  test("валидный номер Visa", () => {
    expect(luhnCheck("4111111111111111")).toBe(true);
  });

  test("валидный номер Mastercard", () => {
    expect(luhnCheck("5555555555554444")).toBe(true);
  });

  test("валидный номер МИР", () => {
    expect(luhnCheck("2200000000000004")).toBe(true);
  });

  test("невалидный номер", () => {
    expect(luhnCheck("1234567890123456")).toBe(false);
  });

  test("слишком короткий номер", () => {
    expect(luhnCheck("411111")).toBe(false);
  });
});

describe("getCardSystem", () => {
  test("Visa", () => {
    expect(getCardSystem("4111111111111111")).toBe("visa");
  });

  test("Mastercard", () => {
    expect(getCardSystem("5555555555554444")).toBe("mastercard");
  });

  test("МИР", () => {
    expect(getCardSystem("2200000000000004")).toBe("mir");
  });

  test("Amex", () => {
    expect(getCardSystem("378282246310005")).toBe("amex");
  });

  test("неизвестная система", () => {
    expect(getCardSystem("9999999999999999")).toBe("unknown");
  });
});

describe("validateCard", () => {
  test("валидная Visa", () => {
    expect(validateCard("4111111111111111")).toEqual({
      valid: true,
      system: "visa",
    });
  });

  test("невалидная карта", () => {
    expect(validateCard("1234567890123456")).toEqual({
      valid: false,
      system: "unknown",
    });
  });
});

const { calculateFinalAmount } = require("../src/pricing");

describe("calculateFinalAmount", () => {
    // Test case 1: No coupon applied
    test("should calculate final amount without any coupon", () => {
        const result = calculateFinalAmount(500, null);
        expect(result).toBe(500);
    });

    test("should return correct amount when no coupon is provided", () => {
        const result = calculateFinalAmount(200);
        expect(result).toBe(200);
    });

    // Test case 2: SAVE10 coupon
    test("should apply SAVE10 coupon correctly for small amounts", () => {
        const result = calculateFinalAmount(100, "SAVE10");
        // 10% of 100 = 10, so 100 - 10 = 90
        expect(result).toBe(90);
    });

    test("should cap SAVE10 discount at 100 for large amounts", () => {
        const result = calculateFinalAmount(2000, "SAVE10");
        // 5% bulk discount first: 2000 - 100 = 1900
        // SAVE10 discount capped at 100: 1900 - 100 = 1800
        expect(result).toBe(1800);
    });

    // Test case 3: FLAT50 boundary case
    test("should apply FLAT50 coupon correctly", () => {
        const result = calculateFinalAmount(200, "FLAT50");
        // 200 - 50 = 150
        expect(result).toBe(150);
    });

    test("should not go below zero with FLAT50 on small amounts", () => {
        const result = calculateFinalAmount(30, "FLAT50");
        // 30 - 50 = -20, but should return 0
        expect(result).toBe(0);
    });

    test("should handle FLAT50 at exact boundary", () => {
        const result = calculateFinalAmount(50, "FLAT50");
        // 50 - 50 = 0
        expect(result).toBe(0);
    });

    // Test case 4: Invalid subtotal throws error
    test("should throw error for negative subtotal", () => {
        expect(() => calculateFinalAmount(-100, "SAVE10")).toThrow("Invalid subtotal");
    });

    test("should throw error for non-numeric subtotal", () => {
        expect(() => calculateFinalAmount("abc", "SAVE10")).toThrow("Invalid subtotal");
    });

    test("should throw error for NaN subtotal", () => {
        expect(() => calculateFinalAmount(NaN, "SAVE10")).toThrow("Invalid subtotal");
    });

    // Test case 5: Case-insensitive coupon
    test("should accept SAVE10 in lowercase", () => {
        const result = calculateFinalAmount(100, "save10");
        expect(result).toBe(90);
    });

    test("should accept FLAT50 in mixed case", () => {
        const result = calculateFinalAmount(200, "fLaT50");
        expect(result).toBe(150);
    });

    test("should accept coupons in uppercase", () => {
        const result = calculateFinalAmount(100, "SAVE10");
        expect(result).toBe(90);
    });

    // Additional edge cases
    test("should apply bulk discount for orders over 1000", () => {
        const result = calculateFinalAmount(1000);
        // 5% discount: 1000 - 50 = 950
        expect(result).toBe(950);
    });

    test("should throw error for invalid coupon code", () => {
        expect(() => calculateFinalAmount(100, "INVALID")).toThrow("Invalid Coupon");
    });

    test("should handle zero subtotal", () => {
        const result = calculateFinalAmount(0);
        expect(result).toBe(0);
    });
});

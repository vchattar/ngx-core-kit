export class DateUtils {
    static isValidDateRange(from: Date, to: Date): boolean {
        return from <= to;
    }

    static isFutureDate(date: Date): boolean {
        return date > new Date();
    }

    static addDays(date: Date, days: number): Date {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }
}
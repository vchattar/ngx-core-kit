export class ValidationUtils {
    static isEmail(email: string): boolean {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    static isMobileNumber(value: string): boolean {
        return /^[6-9]\d{9}$/.test(value);
    }

    static isNumeric(value: any): boolean {
        return !isNaN(value) && !isNaN(parseFloat(value));
    }
}
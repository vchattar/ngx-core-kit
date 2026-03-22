export class StringUtils {
    static isNullOrEmpty(value: string | null | undefined): boolean {
        return !value || value.trim().length === 0;
    }

    static toTitleCase(value: string): string {
        return value.replace(/\w\S*/g, txt =>
            txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
    }

    static truncate(value: string, limit: number): string {
        return value.length > limit ? value.substring(0, limit) + '...' : value;
    }
}
// Utility helper functions
export class HelperUtils {
  static async delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  static generateRandomEmail() {
    const timestamp = Date.now();
    return `testuser_${timestamp}@example.com`;
  }

  static generateRandomString(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  static extractNumberFromString(str) {
    const regex = /\d+\.?\d*/g;
    const matches = str.match(regex);
    return matches ? matches[0] : null;
  }

  static formatCurrency(amount) {
    return `₹ ${amount.toLocaleString('en-IN')}`;
  }

  static async retryAsync(fn, retries = 3, delayMs = 1000) {
    for (let i = 0; i < retries; i++) {
      try {
        return await fn();
      } catch (error) {
        if (i === retries - 1) throw error;
        await this.delay(delayMs);
      }
    }
  }

  static getCurrentDate() {
    return new Date().toISOString().split('T')[0];
  }

  static formatDateForComparison(date) {
    return date.toLocaleDateString('en-IN');
  }
}

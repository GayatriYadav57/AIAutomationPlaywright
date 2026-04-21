// Test data for automation tests
export const testData = {
  validCredentials: {
    email: 'your-email@example.com',
    password: 'your-password',
  },
  invalidCredentials: {
    email: 'invalid@example.com',
    password: 'wrongpassword',
  },
  searchQueries: {
    product1: 'laptop',
    product2: 'headphones',
    product3: 'mobile phone',
  },
  fashionCategories: {
    fashion: 'Fashion',
    jewelry: 'Jewellery',
    bangles: 'Bangles & Bracelets',
  },
  priceRange: {
    min: 1000,
    max: 50000,
  },
  quantities: [1, 2, 5, 10],
  urls: {
    home: 'https://www.amazon.in',
    login: 'https://www.amazon.in/ap/signin',
    cart: 'https://www.amazon.in/gp/cart/view.html',
  },
};

export const browserConfigs = {
  timeout: 30000,
  navigationTimeout: 30000,
  waitForTimeout: 5000,
};

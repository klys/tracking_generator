/**
 * Tracking Number Generator for Various Shipping Carriers
 * Generates valid-format tracking numbers for testing purposes
 */

/**
 * Generate a random digit
 */
function randomDigit() {
  return Math.floor(Math.random() * 10);
}

/**
 * Generate a random number with specified length
 */
function randomNumber(length) {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += randomDigit();
  }
  return result;
}

/**
 * Generate a random uppercase letter
 */
function randomLetter() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  return letters[Math.floor(Math.random() * letters.length)];
}

/**
 * Calculate check digit for UPS using Mod 10 algorithm
 */
function calculateUPSCheckDigit(trackingNumber) {
  let odd = 0;
  let even = 0;
  
  for (let i = 0; i < trackingNumber.length; i++) {
    const digit = parseInt(trackingNumber[i]);
    if (i % 2 === 0) {
      odd += digit;
    } else {
      even += digit;
    }
  }
  
  const total = odd + (even * 2);
  const checkDigit = (10 - (total % 10)) % 10;
  return checkDigit;
}

/**
 * Calculate check digit for USPS using Mod 11 algorithm
 */
function calculateUSPSCheckDigit(trackingNumber) {
  const weights = [8, 6, 4, 2, 3, 5, 9, 7];
  let sum = 0;
  
  for (let i = 0; i < 8; i++) {
    sum += parseInt(trackingNumber[i]) * weights[i];
  }
  
  const remainder = sum % 11;
  let checkDigit;
  
  if (remainder === 0) {
    checkDigit = 5;
  } else if (remainder === 1) {
    checkDigit = 0;
  } else {
    checkDigit = 11 - remainder;
  }
  
  return checkDigit;
}

/**
 * Generate UPS tracking number
 * Format: 1Z + 6 alphanumeric + 10 digits + check digit
 */
function generateUPS() {
  let tracking = '1Z';
  
  // 6 alphanumeric characters (shipper account)
  for (let i = 0; i < 6; i++) {
    tracking += Math.random() > 0.5 ? randomLetter() : randomDigit();
  }
  
  // 10 digits
  const digits = randomNumber(9);
  tracking += digits;
  
  // Check digit
  const numericPart = tracking.slice(2).replace(/[A-Z]/g, (char) => {
    return (char.charCodeAt(0) - 55).toString();
  });
  
  const checkDigit = calculateUPSCheckDigit(numericPart);
  tracking += checkDigit;
  
  return tracking;
}

/**
 * Generate USPS tracking number
 * Format: 20 or 22 digits starting with 9400, 9205, 9407, 9303, etc.
 */
function generateUSPS() {
  const prefixes = ['9400', '9205', '9407', '9303', '9270'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  
  // Generate 16 more digits
  const middle = randomNumber(16);
  
  // USPS 20-digit format
  return prefix + middle;
}

/**
 * Generate FedEx tracking number
 * Format: 12 digits or 15 digits
 */
function generateFedEx() {
  const format = Math.random() > 0.5 ? 12 : 15;
  return randomNumber(format);
}

/**
 * Generate Canada Post tracking number
 * Format: 16 digits starting with specific prefixes
 */
function generateCanadaPost() {
  const prefixes = ['1371', '1372', '1373'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  
  return prefix + randomNumber(12);
}

/**
 * Generate DHL tracking number
 * Format: 10 or 11 digits
 */
function generateDHL() {
  const format = Math.random() > 0.5 ? 10 : 11;
  return randomNumber(format);
}

/**
 * Generate Amazon Logistics tracking number
 * Format: TBA + 12 digits
 */
function generateAmazonLogistics() {
  return 'TBA' + randomNumber(12);
}

/**
 * Generate OnTrac tracking number
 * Format: C + 14 digits
 */
function generateOnTrac() {
  return 'C' + randomNumber(14);
}

/**
 * Generate LaserShip tracking number
 * Format: 1LS + 12 digits or LX + 11 digits
 */
function generateLaserShip() {
  if (Math.random() > 0.5) {
    return '1LS' + randomNumber(12);
  } else {
    return 'LX' + randomNumber(11);
  }
}

/**
 * Generate Royal Mail tracking number
 * Format: 2 letters + 9 digits + 2 letters (GB)
 */
function generateRoyalMail() {
  const prefixes = ['RN', 'RG', 'RM', 'RJ', 'RK'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  
  return prefix + randomNumber(9) + 'GB';
}

/**
 * Main function to generate tracking number based on shipper
 * @param {string} shipper - The name of the shipping carrier
 * @returns {string} Generated tracking number
 */
export function generateTrackingNumber(shipper) {
  const shipperLower = shipper.toLowerCase().trim();
  
  switch (shipperLower) {
    case 'ups':
      return generateUPS();
    
    case 'usps':
      return generateUSPS();
    
    case 'fedex':
      return generateFedEx();
    
    case 'canada post':
    case 'canadapost':
      return generateCanadaPost();
    
    case 'dhl':
      return generateDHL();
    
    case 'amazon logistics':
    case 'amazon':
    case 'amzl':
      return generateAmazonLogistics();
    
    case 'ontrac':
      return generateOnTrac();
    
    case 'lasership':
      return generateLaserShip();
    
    case 'royal mail':
    case 'royalmail':
      return generateRoyalMail();
    
    default:
      throw new Error(`Unsupported shipper: ${shipper}. Supported shippers: UPS, USPS, FedEx, Canada Post, DHL, Amazon Logistics, OnTrac, LaserShip, Royal Mail`);
  }
}

// Export the main function and individual generators
/*module.exports = {
  generateTrackingNumber,
  generateUPS,
  generateUSPS,
  generateFedEx,
  generateCanadaPost,
  generateDHL,
  generateAmazonLogistics,
  generateOnTrac,
  generateLaserShip,
  generateRoyalMail
};

// Example usage if run directly
if (require.main === module) {
  const shippers = [
    'UPS',
    'USPS',
    'FedEx',
    'Canada Post',
    'DHL',
    'Amazon Logistics',
    'OnTrac',
    'LaserShip',
    'Royal Mail'
  ];
  
  console.log('Sample Tracking Numbers:\n');
  shippers.forEach(shipper => {
    const trackingNumber = generateTrackingNumber(shipper);
    console.log(`${shipper.padEnd(20)}: ${trackingNumber}`);
  });
}*/
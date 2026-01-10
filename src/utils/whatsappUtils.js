/**
 * WhatsApp Business Integration Utility
 * Generates WhatsApp URLs with pre-filled messages for product orders
 */

// Replace this with your actual business WhatsApp number (with country code, no + or spaces)
const BUSINESS_WHATSAPP_NUMBER = '919876543210'; // Example: 919876543210 for India

/**
 * Generates a WhatsApp redirect URL with pre-filled product order message
 * @param {Object} product - Product object containing name, description, and features
 * @returns {string} WhatsApp URL
 */
export const generateWhatsAppOrderLink = (product) => {
    // Create a formatted message with product details
    const message = `Hello LeoTek! 👋

I'm interested in ordering the following product:

*${product.name}*

📝 Details:
${product.description}

✨ Features I'm interested in:
${product.features.map(feature => `• ${feature}`).join('\n')}

Could you please provide more information about pricing, availability, and installation?

Thank you!`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);

    // Generate WhatsApp URL (works for both mobile and desktop)
    const whatsappURL = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodedMessage}`;

    return whatsappURL;
};

/**
 * Opens WhatsApp with pre-filled product order message
 * @param {Object} product - Product object
 */
export const redirectToWhatsAppOrder = (product) => {
    const url = generateWhatsAppOrderLink(product);
    window.open(url, '_blank');
};

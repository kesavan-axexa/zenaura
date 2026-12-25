/** Short labels used by controls and forms across the site. */
export const interfaceText = {
  skipLink: "Skip to content",
  discoverProduct: "Discover product",
  viewAllProducts: "View all products",
  productSlider: { previous: "Previous product", next: "Next product" },
  reviewSlider: { previous: "Previous review", next: "Next review" },
  sampleReview: "Sample text, not a customer review",
  catalogue: {
    title: "The range",
    description: "Skin, hair and body care, made to be used every day.",
    filters: { all: "All", filter: "Filter by category" },
  },
  product: {
    enquire: "Enquire about this",
    benefits: "What to expect",
    ingredients: "Ingredients",
    usage: "How to use",
    related: "Continue the ritual",
    viewer: { hint: "Drag to turn", control: "Product pack in 3D. Use the left and right arrow keys to turn it." },
    availability: { available: "Available to order", "coming-soon": "Coming soon", "out-of-stock": "Out of stock" },
  },
  notFound: { title: "This path has overgrown", description: "The page you are looking for is not here.", action: "Back to home" },
};

export const contactPageContent = {
  title: "Let’s talk",
  description: "Questions about a product, an order or your routine? Write to us.",
  image: { src: "/images/scenes/leaves.webp", alt: "" },
  detailsTitle: "Other ways to reach us",
  form: {
    fields: { name: "Name", email: "Email", phone: "Phone", subject: "Subject", product: "Product", message: "Message" },
    optional: "optional",
    noProduct: "No specific product",
    submit: "Send enquiry",
    submitting: "Sending enquiry",
    invalid: "Check the highlighted fields, then send again.",
    sent: { title: "Enquiry sent", description: "Thank you. We will reply by email." },
    failed: "Your enquiry was not sent. Check your connection and try again, or email us instead.",
    notConfigured: "Your enquiry was not sent, because online enquiries are not switched on yet. Email us instead and your message will be filled in.",
    emailInstead: "Open in email",
    subjectFor: "Enquiry about",
  },
};

export type ContactFormText = typeof contactPageContent.form;

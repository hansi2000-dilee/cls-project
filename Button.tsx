@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Cormorant+Garamond", serif;

  --color-brand-beige: #FAF9F6;
  --color-brand-warm-grey: #F5F2ED;
  --color-brand-neutral: #E5E0D8;
  --color-brand-dark: #2D2D2B;
  --color-brand-ebony: #1A1A1A;
  --color-brand-accent: #5B5B42;
  
  --shadow-luxury: 0 10px 40px -15px rgba(0, 0, 0, 0.05);
}

@layer base {
  body {
    @apply bg-brand-beige text-brand-dark font-sans antialiased;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-serif font-bold tracking-tight text-brand-ebony;
  }

  ::selection {
    @apply bg-brand-neutral text-brand-dark;
  }
}

.luxury-shadow {
  box-shadow: var(--shadow-luxury);
}

.luxury-card {
  @apply bg-white border border-neutral-200/50 rounded-[2rem] shadow-luxury;
}

.form-input {
  @apply w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-accent/30 transition-all placeholder:text-neutral-400;
}

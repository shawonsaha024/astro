/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: 'inherit',
            a: {
              color: '#4f46e5',
              '&:hover': {
                color: '#4338ca',
              },
            },
            h1: {
              color: 'inherit',
            },
            h2: {
              color: 'inherit',
              marginTop: '2em',
              marginBottom: '0.5em',
            },
            h3: {
              color: 'inherit',
              marginTop: '1.5em',
              marginBottom: '0.5em',
            },
            'ul, ol': {
              marginTop: '0.5em',
              marginBottom: '1em',
              paddingLeft: '1.5em',
            },
            'ul > li, ol > li': {
              marginTop: '0.25em',
              marginBottom: '0.25em',
            },
            'ul > li::marker': {
              color: '#4f46e5',
            },
            'ol > li::marker': {
              color: '#4f46e5',
            },
            blockquote: {
              borderLeftColor: '#6366f1',
              fontStyle: 'normal',
              padding: '0.5rem 0 0.5rem 1rem',
              margin: '1.5rem 0',
            },
            'blockquote p:first-of-type::before, blockquote p:last-of-type::after': {
              content: 'none',
            },
            img: {
              borderRadius: '0.5rem',
              marginTop: '1.5rem',
              marginBottom: '1.5rem',
              marginLeft: 'auto',
              marginRight: 'auto',
              maxHeight: '500px',
              width: 'auto',
            },
            code: {
              backgroundColor: 'rgba(107, 114, 128, 0.1)', 
              padding: '0.2em 0.4em',
              borderRadius: '0.25rem',
              fontSize: '0.875em',
            },
            pre: {
              backgroundColor: '#1f2937',
              color: '#f3f4f6',
              padding: '1rem',
              borderRadius: '0.5rem',
              overflowX: 'auto',
              margin: '1.5rem 0',
            },
            'pre code': {
              backgroundColor: 'transparent',
              padding: 0,
              borderRadius: 0,
            },
            table: {
              width: '100%',
              borderCollapse: 'collapse',
              margin: '1.5rem 0',
            },
            'th, td': {
              border: '1px solid #e5e7eb',
              padding: '0.5rem 1rem',
              textAlign: 'left',
            },
            th: {
              backgroundColor: '#f9fafb',
              fontWeight: 600,
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
